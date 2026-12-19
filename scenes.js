// 프리셋 배경 3종: school(학교) · office(회사) · festival(축제)
// 새 배경을 만들려면 window.SCENES.이름 = { label, draw(kind, gy, pal, H) } 를 더하면 된다.
//   kind : 'title' | 'hello' | 'quest' | 'done' | 'og' (어느 화면의 배경인지)
//   gy   : 캐릭터가 서는 바닥 줄의 y (픽셀 좌표, 가로 180 기준)
//   pal  : { lit } 저녁이면 lit=1 → 창문에 불을 켠다
//   H    : index.html 이 넘겨주는 도구 { r(x,y,w,h,색), tree, lawn, LW, LH, t(ms) }
// 하늘과 구름은 index.html 이 이미 그려 놓았으니 여기선 하늘 아래만 그린다. 캐릭터는 그 위에 index.html 이 그린다.
window.SCENES = window.SCENES || {};

(() => {
  // 같은 자리는 늘 같은 값 (프레임마다 깜빡이지 않게)
  const hash2 = (x, y) => (Math.imul(x | 0, 73856093) ^ Math.imul(y | 0, 19349663)) >>> 0;
  const line = (r, x0, y0, x1, y1, c) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let s = 0; s <= n; s++) r(x0 + ((x1 - x0) * s) / n, y0 + ((y1 - y0) * s) / n, 1, 1, c);
  };

  // ================= 학교 =================
  function school(H, ox, gy, pal) {
    const { r } = H;
    const B = '#b8693f', Bd = '#8e4b2b', Be = '#e8dcc4', BeS = '#cdbd9c', G = '#33486a', GL = '#8fb9dc';
    const win = (x, y, w, h) => {
      const lit = pal.lit && hash2(x - ox, y - gy) % 100 < 45;
      r(x, y, w, h, lit ? '#ffd36b' : G);
      if (!lit) r(x, y, 1, 1, GL);
    };
    r(ox + 2, gy - 56, 42, 56, B);
    r(ox + 2, gy - 58, 42, 2, Be);
    for (let y = gy - 51; y < gy - 8; y += 7) for (let x = ox + 5; x < ox + 41; x += 5) win(x, y, 3, 4);
    r(ox + 22, gy - 56, 2, 56, Be);
    r(ox + 44, gy - 64, 24, 64, Be);
    r(ox + 44, gy - 66, 24, 2, BeS);
    for (let y = gy - 59; y < gy - 8; y += 7) { r(ox + 44, y + 5, 24, 1, B); for (let x = ox + 47; x < ox + 66; x += 5) win(x, y, 3, 4); }
    r(ox + 68, gy - 76, 28, 76, Be);
    r(ox + 68, gy - 78, 28, 2, BeS);
    r(ox + 70, gy - 76, 2, 76, BeS);
    r(ox + 78, gy - 72, 9, 62, '#4f7fae');
    for (let y = gy - 70; y < gy - 10; y += 4) r(ox + 78, y, 9, 1, GL);
    r(ox + 82, gy - 72, 1, 62, '#2e4a6e');
    for (let y = gy - 70; y < gy - 12; y += 7) { win(ox + 72, y, 3, 4); win(ox + 90, y, 3, 4); }
    r(ox + 76, gy - 10, 13, 10, '#2a2f45');
    r(ox + 78, gy - 8, 4, 8, '#4f7fae'); r(ox + 83, gy - 8, 4, 8, '#4f7fae');
    r(ox + 96, gy - 68, 82, 68, Be);
    r(ox + 96, gy - 70, 82, 2, '#c9c4bb');
    r(ox + 96, gy - 71, 82, 1, '#7d7a75');
    for (let y = gy - 64; y < gy - 34; y += 6) { r(ox + 96, y - 1, 82, 4, B); for (let x = ox + 99; x < ox + 176; x += 4) win(x, y, 2, 3); }
    r(ox + 104, gy - 32, 74, 7, '#5d86b5');
    for (let x = ox + 104; x < ox + 178; x += 4) r(x, gy - 32, 1, 7, '#2e4a6e');
    r(ox + 104, gy - 33, 74, 1, '#7d7a75');
    r(ox + 116, gy - 22, 62, 22, '#a65a34');
    r(ox + 116, gy - 24, 62, 2, Be);
    r(ox + 136, gy - 17, 34, 1, '#f3e9d2'); r(ox + 140, gy - 14, 26, 1, '#f3e9d2');
    r(ox + 108, gy - 22, 8, 22, Bd);
    for (let x = ox + 116; x < ox + 178; x += 3) r(x, gy - 5, 1, 5, '#cfcac4');
    r(ox + 116, gy - 5, 62, 1, '#cfcac4');
  }
  window.SCENES.school = {
    label: '학교',
    draw(kind, gy, pal, H) {
      const { LW } = H;
      if (kind === 'title') { school(H, 0, gy, pal); H.lawn(gy); H.tree(-6, gy + 2, 0.8); H.tree(160, gy + 2, 0.8); }
      if (kind === 'hello') { H.lawn(gy); H.tree(-8, gy + 2, 1.3); H.tree(LW - 22, gy + 2, 1.3); H.tree(30, gy, 0.7); H.tree(LW - 50, gy, 0.7); }
      if (kind === 'quest') { school(H, 0, gy, pal); H.lawn(gy); H.tree(-4, gy + 2, 0.9); }
      if (kind === 'done') { school(H, -22, gy, pal); H.lawn(gy, true); }
      if (kind === 'og') { school(H, 92, gy, pal); H.lawn(gy); H.tree(76, gy + 2, 0.9); }
    },
  };

  // ================= 회사 (유리 오피스 타워 + 보도) =================
  function skyline(H, gy, pal) {
    const { r, LW } = H;
    const far = pal.lit ? '#4b3f78' : '#9bbfdf', farW = pal.lit ? '#ffd36b' : '#d6ebf8';
    let x = -6, i = 3;
    while (x < LW) {
      const w = 14 + ((i * 7) % 4) * 4, h = 26 + ((i * 13) % 5) * 10;
      r(x, gy - h, w, h, far);
      for (let yy = gy - h + 4; yy < gy - 6; yy += 6) for (let xx = x + 3; xx < x + w - 3; xx += 5) {
        if (pal.lit ? hash2(xx, yy) % 7 < 3 : hash2(xx, yy) % 11 === 0) r(xx, yy, 2, 2, farW);
      }
      x += w + 2; i++;
    }
  }
  function tower(H, ox, gy, pal) {
    const { r } = H;
    const glass = (x, y, w, h) => {
      const lit = pal.lit && hash2(x - ox, y - gy) % 100 < 42;
      r(x, y, w, h, lit ? '#ffd36b' : '#4a6f96');
      if (!lit) r(x, y, w, 1, '#8fbbe0');
    };
    // 왼쪽 중층동
    r(ox, gy - 58, 62, 58, '#c9d3df');
    r(ox, gy - 60, 62, 2, '#e8eef5');
    for (let y = gy - 54; y < gy - 16; y += 7) for (let x = ox + 4; x < ox + 58; x += 7) glass(x, y, 5, 4);
    r(ox, gy - 12, 62, 12, '#8a96a8');
    for (let x = ox + 4; x < ox + 58; x += 9) r(x, gy - 10, 6, 10, '#2a3550');
    // 가운데 타워
    r(ox + 62, gy - 104, 44, 104, '#5f7a99');
    r(ox + 62, gy - 106, 44, 3, '#3f566f');
    for (let y = gy - 98; y < gy - 18; y += 6) for (let x = ox + 65; x < ox + 104; x += 6) glass(x, y, 4, 4);
    for (let x = ox + 64; x < ox + 106; x += 6) r(x, gy - 103, 1, 88, '#3f566f');
    r(ox + 83, gy - 116, 2, 10, '#3f566f');
    r(ox + 83, gy - 117, 2, 2, pal.lit ? '#ff5a5a' : '#e04848');
    // 오른쪽 로비동
    r(ox + 106, gy - 44, 74, 44, '#e2dccd');
    r(ox + 106, gy - 46, 74, 2, '#f4efe4');
    for (let y = gy - 40; y < gy - 26; y += 6) for (let x = ox + 110; x < ox + 176; x += 7) glass(x, y, 5, 4);
    r(ox + 112, gy - 22, 62, 22, '#2a3550');
    for (let x = ox + 114; x < ox + 172; x += 10) r(x, gy - 20, 8, 20, pal.lit ? '#ffe08a' : '#6f93b8');
    r(ox + 136, gy - 17, 16, 17, '#8fbbe0');
    r(ox + 143, gy - 17, 2, 17, '#2a3550');
    r(ox + 130, gy - 21, 28, 3, '#c8323c');
    r(ox + 112, gy - 27, 62, 4, '#2a3550');
    r(ox + 120, gy - 26, 22, 2, '#ffd23f');
  }
  function pave(H, gy, dusk) {
    const { r, LW, LH } = H;
    const a = dusk ? '#6f6a85' : '#b9b4c4', b = dusk ? '#5f5a75' : '#a39eb4';
    r(0, gy, LW, LH - gy, a);
    for (let y = gy + 6; y < LH; y += 8) {
      r(0, y, LW, 1, b);
      for (let x = (((y - gy) >> 3) & 1) * 8; x < LW; x += 16) r(x, y - 7, 1, 7, b);
    }
    r(0, gy, LW, 3, dusk ? '#9a95b0' : '#e4e0ee');
    r(0, gy + 3, LW, 1, dusk ? '#4a4560' : '#8d88a0');
  }
  function planter(H, x, gy, s = 1) {
    const { r } = H;
    r(x, gy - 6 * s, 14 * s, 6 * s, '#8e4b2b');
    r(x, gy - 6 * s, 14 * s, 1, '#b8693f');
    r(x - 1, gy - 13 * s, 16 * s, 8 * s, '#3f9e4a');
    r(x + 2, gy - 13 * s, 5 * s, 3 * s, '#68c262');
    r(x + 9 * s, gy - 9 * s, 5 * s, 3 * s, '#2b7a36');
  }
  function lamp(H, x, gy, pal) {
    const { r } = H;
    r(x, gy - 42, 2, 42, '#3a3550');
    r(x - 4, gy - 44, 10, 3, '#3a3550');
    r(x - 3, gy - 41, 8, 2, pal.lit ? '#ffe9a6' : '#cfcac4');
    if (pal.lit) { r(x - 5, gy - 39, 12, 2, 'rgba(255,233,166,.35)'); r(x - 6, gy - 37, 14, 2, 'rgba(255,233,166,.2)'); }
  }
  window.SCENES.office = {
    label: '회사',
    // 이 배경의 기본 인사말 (config.js 의 texts.hello 가 있으면 그게 우선)
    texts: { hello: '{full} 님 오셨군요! 반가워요' },
    // 정장: 흰 셔츠 + 네이비 재킷 + 붉은 넥타이, 아래는 차콜
    outfit: () => ({ vest: '#2b3a55', tag: '#2b3a55', crest: '#2b3a55', trimR: '#1f2a42', tie: '#c8323c', pants: '#2b3340', skirt: '#2b3340', skirtG: '#2b3340', skirtN: '#1f2733' }),
    draw(kind, gy, pal, H) {
      const { LW } = H;
      const dusk = !!pal.lit;
      if (kind === 'title') { skyline(H, gy, pal); tower(H, 0, gy, pal); pave(H, gy, dusk); planter(H, 2, gy + 2); planter(H, LW - 18, gy + 2); }
      if (kind === 'hello') { skyline(H, gy, pal); pave(H, gy, dusk); lamp(H, 18, gy, pal); lamp(H, LW - 22, gy, pal); planter(H, 44, gy + 1, 0.9); planter(H, LW - 60, gy + 1, 0.9); }
      if (kind === 'quest') { skyline(H, gy, pal); tower(H, 0, gy, pal); pave(H, gy, dusk); planter(H, 2, gy + 2); }
      if (kind === 'done') { skyline(H, gy, pal); tower(H, -22, gy, pal); pave(H, gy, true); lamp(H, LW - 10, gy, pal); }
      if (kind === 'og') { skyline(H, gy, pal); tower(H, 92, gy, pal); pave(H, gy, dusk); planter(H, 76, gy + 2); }
    },
  };

  // ================= 축제 (대관람차 · 줄깃발 · 천막 · 풍선) =================
  function wheel(H, cx, cy, R, gy, pal) {
    const { r } = H;
    const spin = H.t / 9000;
    const rim = pal.lit ? '#ffd9c2' : '#ffffff', frame = pal.lit ? '#e7a39a' : '#c9d3df';
    line(r, cx, cy, cx - 16, gy, frame); line(r, cx, cy, cx + 16, gy, frame);
    line(r, cx - 1, cy, cx - 17, gy, frame); line(r, cx + 1, cy, cx + 17, gy, frame);
    for (let a = 0; a < 360; a += 2) {
      const rad = (a * Math.PI) / 180;
      r(cx + Math.cos(rad) * R, cy + Math.sin(rad) * R, 1, 1, rim);
      if (a % 4 === 0) r(cx + Math.cos(rad) * (R - 7), cy + Math.sin(rad) * (R - 7), 1, 1, frame);
    }
    const cols = ['#e04848', '#ffd23f', '#3d7be0', '#68c262', '#b98cff', '#ff9f43'];
    for (let k = 0; k < 8; k++) {
      const a = spin + (k * Math.PI) / 4, ex = cx + Math.cos(a) * R, ey = cy + Math.sin(a) * R;
      line(r, cx, cy, ex, ey, frame);
      r(ex - 2, ey + 1, 5, 4, cols[k % cols.length]);
      r(ex - 2, ey + 1, 5, 1, '#1d1830');
      if (pal.lit) { r(ex - 3, ey - 2, 1, 1, '#ffe9a6'); r(ex + 3, ey - 2, 1, 1, '#ffe9a6'); }
    }
    if (pal.lit) for (let a = 0; a < 360; a += 15) { const rad = ((a + spin * 20) * Math.PI) / 180; r(cx + Math.cos(rad) * (R + 1), cy + Math.sin(rad) * (R + 1), 2, 2, '#ffe9a6'); }
    r(cx - 2, cy - 2, 5, 5, '#ffd23f');
    r(cx - 2, cy - 2, 5, 1, '#1d1830');
  }
  function tent(H, x, gy, w, h, c1) {
    const { r } = H;
    r(x, gy - h, w, h, '#f6f0e0');
    for (let xx = x; xx < x + w; xx += 8) r(xx, gy - h, 4, h, c1);
    r(x, gy - 5, w, 5, '#3a3550');
    r(x + w / 2 - 6, gy - 14, 12, 14, '#2a2430');
    const rows = 12, peak = gy - h - rows;
    for (let i = 0; i < rows; i++) {
      const rw = Math.round(((w + 8) * (i + 1)) / rows), xs = Math.round(x + w / 2 - rw / 2);
      for (let xx = xs; xx < xs + rw; xx++) r(xx, peak + i, 1, 1, (((xx - x + 400) >> 2) & 1) ? '#f6f0e0' : c1);
    }
    r(x + w / 2 - 1, peak - 4, 2, 5, '#3a3550');
    r(x + w / 2 + 1, peak - 4, 5, 3, '#ffd23f');
  }
  function bunting(H, y0, pal, sag = 9) {
    const { r, LW } = H;
    const cols = ['#e04848', '#ffd23f', '#3d7be0', '#68c262', '#ff9f43', '#b98cff'];
    r(1, y0 - 2, 2, 64, '#6b4423'); r(LW - 4, y0 - 2, 2, 64, '#6b4423');
    for (let x = 3; x < LW - 4; x++) r(x, y0 + Math.sin((Math.PI * (x - 3)) / (LW - 7)) * sag, 1, 1, '#3a3550');
    let k = 0;
    for (let x = 8; x < LW - 10; x += 9, k++) {
      const y = y0 + Math.sin((Math.PI * (x - 3)) / (LW - 7)) * sag + 1;
      const c = cols[k % cols.length];
      r(x, y, 6, 1, c); r(x + 1, y + 1, 4, 1, c); r(x + 2, y + 2, 2, 1, c); r(x + 2, y + 3, 1, 1, c);
      if (pal.lit) r(x + 2, y - 2, 2, 2, '#ffe9a6');
    }
  }
  function balloon(H, x, y, c) {
    const { r } = H;
    const by = y + Math.round(Math.sin(H.t / 700 + x) * 1.2);
    r(x + 1, by, 4, 1, c); r(x, by + 1, 6, 5, c); r(x + 1, by + 6, 4, 1, c);
    r(x + 1, by + 2, 1, 2, 'rgba(255,255,255,.7)');
    r(x + 2, by + 7, 2, 1, c);
    r(x + 3, by + 8, 1, 9, 'rgba(29,24,48,.55)');
  }
  const BALLOONS = (H, gy, xs) => xs.forEach(([x, dy, c]) => balloon(H, x, gy - dy, c));
  const TEES = [['#e04848', '#b83a3a'], ['#3d7be0', '#2f5fb0'], ['#ffd23f', '#d9a514'], ['#68c262', '#4e9a49'], ['#b98cff', '#8f66d6'], ['#ff9f43', '#d47f2a'], ['#f6f6f2', '#d9d9d4']];
  window.SCENES.festival = {
    label: '축제',
    // 캐주얼: 사람마다 다른 색 티셔츠 + 청바지 (특징이 같으면 늘 같은 색)
    outfit: (p, seedOf) => {
      const [a, b] = TEES[seedOf(JSON.stringify(p)) % TEES.length];
      return { shirt: a, vest: b, tag: b, crest: b, tie: b, trimR: a, trimG: a, pants: '#3a4f7a', skirt: '#4a6fa5', skirtG: '#5d84bb', skirtN: '#3a5a8a' };
    },
    draw(kind, gy, pal, H) {
      const { LW } = H;
      const dusk = !!pal.lit;
      if (kind === 'title') {
        wheel(H, LW - 52, gy - 62, 32, gy, pal);
        tent(H, 6, gy, 52, 22, '#e04848');
        bunting(H, gy - 96, pal);
        H.lawn(gy, dusk);
        BALLOONS(H, gy, [[64, 52, '#ff6b6b'], [72, 44, '#ffd23f'], [80, 54, '#3d7be0']]);
      }
      if (kind === 'hello') {
        tent(H, -14, gy, 48, 22, '#3d7be0');
        tent(H, LW - 38, gy, 48, 22, '#e04848');
        bunting(H, gy - 84, pal);
        H.lawn(gy, dusk);
        BALLOONS(H, gy, [[44, 46, '#ffd23f'], [LW - 52, 50, '#68c262'], [LW - 60, 40, '#ff6b6b']]);
      }
      if (kind === 'quest') {
        wheel(H, LW - 50, gy - 54, 30, gy, pal);
        tent(H, 4, gy, 48, 20, '#3d7be0');
        bunting(H, gy - 84, pal, 7);
        H.lawn(gy, dusk);
      }
      if (kind === 'done') {
        wheel(H, LW - 40, gy - 58, 32, gy, pal);
        tent(H, -10, gy, 50, 22, '#e04848');
        bunting(H, gy - 90, pal);
        H.lawn(gy, true);
        BALLOONS(H, gy, [[52, 50, '#ff6b6b'], [60, 42, '#ffd23f'], [LW - 80, 56, '#b98cff']]);
      }
      if (kind === 'og') {
        wheel(H, 160, gy - 62, 34, gy, pal);
        tent(H, 96, gy, 44, 20, '#e04848');
        bunting(H, gy - 100, pal, 8);
        H.lawn(gy, dusk);
        BALLOONS(H, gy, [[90, 52, '#ffd23f'], [212, 56, '#3d7be0'], [222, 46, '#ff6b6b']]);
      }
    },
  };
})();
