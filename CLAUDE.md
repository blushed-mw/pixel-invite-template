# 픽셀 초대장 — AI 작업 안내

이 저장소는 모바일 세로 화면용 픽셀 초대장 템플릿이다. 사용자가 "우리 모임용으로 바꿔줘"라고 하면 아래를 지켜라.

## 바꿔도 되는 것 (여기만 고친다)
- `config.js` — 로고 글자, 일시·장소·참가비, 문구(`texts`), 배경(`scene`), 구글폼, 문의처, 오픈채팅
- `roster.csv` 또는 `roster.private.csv` — 명단 (`이름,성별`). 고친 뒤 `node tools/build.js`
- `scenes.js` — 새 배경을 **추가**할 때만. 기존 장면은 건드리지 않는다
- `og.png` — 로고·배경이 바뀌면 다시 만든다 (`index.html?og&download`)

## 건드리지 않는 것
- `index.html` 의 스크립트, `lib.js` — 엔진. 이름 해시와 캐릭터 배정이 빌더·build.js 와 같아야 해서, 한 곳만 고치면 명단이 깨진다
- `roster.js` — 자동 생성 파일
- 응답 항목: 이름 / 참석(갈게·아직 몰라·못 가) / 한마디 / 선입금. 질문을 더 만들지 않는다 (구글폼 연결이 깨진다)
- 글자 크기: 둥근모꼴은 16·32·48px만. 다른 크기는 번진다

## 작업 규칙
- 계좌·전화번호는 사용자가 알려준 값만 `config.js` 에 넣는다. 다른 파일·로그·커밋 메시지에 옮겨 적지 않는다
- 실제 명단은 `roster.private.csv` 에 둔다 (`.gitignore` 됨). `roster.csv` 에 진짜 이름을 넣지 않는다
- 문구는 모임 분위기에 맞는 말투로, 한 대화창에 한 문장. 한 줄 로고는 한글 11자 이내
- `config.js` 나 `roster.js` 를 고쳤으면 `index.html` 의 `?v=` 값도 바꾼다 (캐시)
- 구글폼 `entry.숫자` 는 "미리 채워진 링크"(이름=AAA, 참석=갈게, 한마디=BBB, 선입금=CCC)에서 뽑는다. `tools/` 말고 `lib.js` 의 `parseFormLink` 를 쓰면 된다
- 확인: `node tools/serve.js 8765` (캐시 없는 서버) 후 `http://localhost:8765/?dry&screen=done&name=이름`. `?dry` 는 구글폼으로 전송하지 않는다
