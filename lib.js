// 초대장 공용 함수 — 화면(index.html), 빌더, node 스크립트(tools/build.js) 셋이 같이 쓴다.
// 이름 해시·캐릭터 자동 배정이 세 곳에서 똑같아야 해서 한 파일에 모았다. 고치면 roster.js 를 다시 만들 것.
(function (root, factory) {
  const lib = factory();
  if (typeof module === 'object' && module.exports) module.exports = lib;
  else root.InviteLib = lib;
})(this, function () {
  // 이름 → 해시. 명단 파일에는 이름 대신 이 값만 들어간다 (salt 는 행사마다 다르게)
  function nameHash(salt, name) {
    const s = salt + ':' + name;
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(36);
  }

  function seedOf(s) {
    let h = 0x811c9dc5;
    for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
    return h;
  }

  // 시드 하나로 캐릭터 특징 한 벌을 만든다
  function genPerson(h, gender) {
    const g = gender || ((h & 1) ? 'f' : 'm');
    const pick = (arr, n) => arr[(h >>> n) % arr.length];
    return {
      g,
      hair: g === 'f' ? pick(['long', 'medium', 'bob', 'ponytail', 'short'], 3) : 'short',
      bangs: !!((h >>> 7) & 1),
      glasses: ((h >>> 9) % 4) === 0,
      color: pick(['black', 'black', 'brown', 'dyed'], 11),
    };
  }

  const toGender = (v) => {
    const t = String(v || '').trim().toLowerCase();
    if (['남', '남자', '남성', 'm', 'male'].includes(t)) return 'm';
    if (['여', '여자', '여성', 'f', 'female'].includes(t)) return 'f';
    return null;
  };
  const HAIRS = ['long', 'medium', 'bob', 'ponytail', 'short'], COLORS = ['black', 'brown', 'dyed'];

  // 이름 뒤에 붙이는 특징 말 (순서 상관없음). 적은 것만 정해지고 나머지는 자동
  const TRAIT_WORDS = {
    안경: { glasses: true }, 안경X: { glasses: false }, 안경없음: { glasses: false },
    앞머리: { bangs: true }, 앞머리X: { bangs: false }, 앞머리없음: { bangs: false },
    흑발: { color: 'black' }, 검정: { color: 'black' }, 갈발: { color: 'brown' }, 갈색: { color: 'brown' }, 염색: { color: 'dyed' }, 탈색: { color: 'dyed' },
    장발: { hair: 'long' }, 긴머리: { hair: 'long' }, 중단발: { hair: 'medium' }, 단발: { hair: 'bob' }, 포니테일: { hair: 'ponytail' }, 묶음: { hair: 'ponytail' }, 짧은머리: { hair: 'short' }, 숏컷: { hair: 'short' },
  };

  // 붙여넣은 명단 글(엑셀 복사 포함) → [{ name, g, hair?, bangs?, glasses?, color? }]
  // 한 줄에 "이름 성별 안경 앞머리 갈발 단발" 처럼. 성별(남/여)과 특징 말은 생략해도 되고, 구분은 탭·쉼표·공백 아무거나
  function parseRoster(text) {
    const rows = [];
    String(text || '').split(/\r?\n/).forEach((line, i) => {
      const t = line.trim();
      if (!t) return;
      const c = t.split(/[\t,]+|\s+/).map((x) => x.trim()).filter(Boolean);
      if (i === 0 && ['이름', 'name'].includes(c[0].toLowerCase())) return;
      const row = { name: c[0].replace(/\s+/g, ''), g: null };
      c.slice(1).forEach((w) => {
        if (toGender(w)) row.g = toGender(w);
        else if (TRAIT_WORDS[w]) Object.assign(row, TRAIT_WORDS[w]);
        else if (HAIRS.includes(w)) row.hair = w;
        else if (COLORS.includes(w)) row.color = w;
      });
      rows.push(row);
    });
    return rows;
  }

  // rows → 화면이 읽는 명단. 이름이 겹치면 오류, 성이 다른 같은 이름이 없으면 이름만 쳐도 찾게 별칭 해시를 더한다
  function buildRoster(rows, salt) {
    const seen = new Set();
    rows.forEach((r) => { if (seen.has(r.name)) throw new Error('이름이 겹쳐요: ' + r.name + ' (동명이인은 뒤에 A, B 같은 표시를 붙여주세요)'); seen.add(r.name); });
    const givenCount = {};
    rows.forEach((r) => { if (r.name.length >= 3) givenCount[r.name.slice(1)] = (givenCount[r.name.slice(1)] || 0) + 1; });
    const people = rows.map((r) => {
      const keys = [nameHash(salt, r.name)];
      if (r.name.length >= 3 && givenCount[r.name.slice(1)] === 1) keys.push(nameHash(salt, r.name.slice(1)));
      const auto = genPerson(seedOf(salt + r.name), r.g || undefined);
      return {
        k: keys, g: auto.g,
        hair: r.hair || auto.hair,
        bangs: r.bangs !== undefined ? r.bangs : auto.bangs,
        glasses: r.glasses !== undefined ? r.glasses : auto.glasses,
        color: r.color || auto.color,
      };
    });
    const all = people.flatMap((p) => p.k);
    if (new Set(all).size !== all.length) throw new Error('이름 해시가 겹쳤어요. config.js 의 salt 를 바꾸고 다시 만드세요');
    return people;
  }
  const rosterJs = (people) => '// 자동 생성 파일 (tools/build.js 또는 빌더). 이름은 해시로만 들어 있다. 직접 고치지 말 것\nwindow.ROSTER = ' + JSON.stringify(people) + ';\n';

  // ---------- 날짜 ----------
  const WD = ['일', '월', '화', '수', '목', '금', '토'];
  const pad = (n) => String(n).padStart(2, '0');
  function fmtDate(iso, withTime) {
    const k = new Date(new Date(iso).getTime() + 9 * 3600e3);
    let s = `${k.getUTCFullYear()}.${pad(k.getUTCMonth() + 1)}.${pad(k.getUTCDate())} (${WD[k.getUTCDay()]})`;
    if (withTime) s += ` ${pad(k.getUTCHours())}:${pad(k.getUTCMinutes())}`;
    return s;
  }

  // ---------- <head> 메타 (카톡·SNS 미리보기는 JS 를 안 돌려서 HTML 에 직접 써야 한다) ----------
  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  function metaBlock(C) {
    const logo = (C.logo || []).filter(Boolean);
    const title = C.pageTitle || C.title || logo.join(' ') || '초대장';
    const desc = C.description || [C.date ? fmtDate(C.date, true) : '', C.place || ''].filter(Boolean).join(' · ') || 'PRESS START ▶ 이름을 넣고 퀘스트를 받아줘!';
    const abs = (f) => (C.siteUrl ? new URL(f, C.siteUrl.replace(/\/?$/, '/')).href : f);
    return [
      `<title>${esc(title)}</title>`,
      `<meta name="description" content="${esc(desc)}">`,
      `<meta property="og:title" content="${esc(C.title || title)}">`,
      `<meta property="og:description" content="${esc(desc)}">`,
      '<meta property="og:type" content="website">',
      ...(C.siteUrl ? [`<meta property="og:url" content="${esc(abs(''))}">`] : []),
      `<meta property="og:image" content="${esc(abs('og.png'))}">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta name="twitter:card" content="summary_large_image">',
    ].join('\n');
  }
  function patchMeta(html, C) {
    const a = html.indexOf('<!-- meta:start'), b = html.indexOf('<!-- meta:end -->');
    if (a < 0 || b < 0) throw new Error('index.html 에서 meta:start / meta:end 표시를 찾지 못했어요');
    const startEnd = html.indexOf('-->', a) + 3;
    return html.slice(0, startEnd) + '\n' + metaBlock(C) + '\n' + html.slice(b);
  }

  // ---------- config.js 글 만들기 (빌더가 사용) ----------
  const q = (v) => JSON.stringify(v);
  function configJs(C) {
    const lines = ['// 초대장 설정. 빌더가 만든 파일이고, 직접 고쳐도 된다. 값을 지우면 그 줄은 화면에서 사라진다',
    '// ⚠ 개인정보 주의: 이 파일에는 입력한 계좌번호·전화번호가 평문으로 들어 있다. 공개 저장소·AI 채팅창·메신저에 파일째 올리거나 붙여넣지 말 것.',
    '//   AI 도구에 도움을 받을 때는 계좌·전화·실명을 가짜 값으로 바꾼 뒤에 보여준다.',
    'window.INVITE_CONFIG = ' + JSON.stringify(C, null, 2) + ';', ''];
    return lines.join('\n');
  }

  // ---------- 구글폼 '미리 채워진 링크'에서 ID 뽑기 ----------
  // 폼의 이름·참석·한마디·선입금 칸에 각각 AAA / 갈게 / BBB / CCC 를 넣고 받은 링크를 넣는다
  function parseFormLink(url) {
    const u = new URL(url.trim());
    const m = u.pathname.match(/\/forms\/d\/e\/([^/]+)\//);
    if (!m) throw new Error('구글폼 링크(…/forms/d/e/…)가 아니에요. "미리 채워진 링크 받기"로 만든 링크를 붙여넣어 주세요');
    const entries = {};
    const want = { AAA: 'name', 갈게: 'attend', BBB: 'message', CCC: 'deposit' };
    u.searchParams.forEach((val, key) => { if (/^entry\.\d+$/.test(key) && want[val]) entries[want[val]] = key; });
    const missing = ['name', 'attend', 'message'].filter((k) => !entries[k]);
    if (missing.length) throw new Error('못 찾은 칸: ' + missing.map((k) => ({ name: '이름(AAA)', attend: '참석(갈게)', message: '한마디(BBB)' })[k]).join(', ') + ' — 미리 채울 때 안내한 값을 그대로 넣었는지 확인해 주세요');
    return { id: m[1], entries };
  }

  return { nameHash, seedOf, genPerson, parseRoster, buildRoster, rosterJs, fmtDate, metaBlock, patchMeta, configJs, parseFormLink };
});
