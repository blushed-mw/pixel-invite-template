// roster.csv + config.js → roster.js, 그리고 index.html 의 <head> 메타를 config.js 값으로 다시 쓴다.
// 실행: node tools/build.js   (빌더를 안 쓰고 직접 고칠 때만 필요하다)
// roster.csv 한 줄: 이름,성별(남/여),안경,앞머리,갈발,단발 … — 성별과 특징 말은 순서 상관없이, 적은 것만 반영되고 나머지는 자동
//   특징 말: 안경/안경X · 앞머리/앞머리X · 흑발/갈발/염색 · 장발/중단발/단발/포니테일/짧은머리
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const lib = require('../lib.js');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

const sandbox = { window: {} };
vm.runInNewContext(read('config.js'), sandbox);
const C = sandbox.window.INVITE_CONFIG;
if (!C) throw new Error('config.js 에서 INVITE_CONFIG 를 못 읽었어요');
if (!C.salt) throw new Error('config.js 의 salt 가 비어 있어요. 아무 글자나 넣어 주세요 (행사마다 다르게)');

// 진짜 명단은 roster.private.csv 에 둔다 (.gitignore 에 들어 있어서 저장소에 안 올라간다). 없으면 예시 roster.csv 를 쓴다
const rosterFile = fs.existsSync(path.join(root, 'roster.private.csv')) ? 'roster.private.csv' : 'roster.csv';
console.log('명단 파일:', rosterFile);
const rows = lib.parseRoster(read(rosterFile));
const people = lib.buildRoster(rows, C.salt);
fs.writeFileSync(path.join(root, 'roster.js'), lib.rosterJs(people));
console.log(`roster.js: ${people.length}명`);

fs.writeFileSync(path.join(root, 'index.html'), lib.patchMeta(read('index.html'), C));
console.log('index.html: <head> 메타 갱신');
console.log('og.png 는 브라우저에서 index.html?og&download 를 열면 내려받을 수 있어요 (빌더가 대신 만들어 주기도 해요)');
