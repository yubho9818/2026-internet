# 심동섭의 홈페이지 — 인터넷활용 기말과제

광운대학교 정보융합학부 2026404056 심동섭의 개인 홈페이지입니다.
인터넷활용 수업에서 배운 JavaScript 코어 객체, DOM 조작, 이벤트 처리를 실습 6개 페이지로 만들어 GitHub Pages에 배포했습니다.

- 홈페이지 주소: <https://yubho9818.github.io/2026-internet/>
- 저장소: <https://github.com/yubho9818/2026-internet>

## 페이지 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 홈(메인) — 소개 문구와 실습 6개 카드 |
| `about.html` | 소개 — 이름·학과·학번, 학력, 관심 분야, 배우는 것 |
| `portfolio.html` | 포트폴리오 — 실습 1~6 링크 목록(`<ol>`) |
| `contact.html` | 연락처 — 이메일, GitHub, 홈페이지 링크 |
| `style.css` | 전체 페이지 공통 스타일 |
| `script.js` | 푸터의 연도 표시 |

## 실습 6개

| 번호 | 페이지 | 사용한 기능 |
|---|---|---|
| 실습 1 | `dday.html` — D-Day 계산기 | `prompt()` 3회, `Date`, `Math.ceil()`, `document.write()`, 취소 시 “계산을 취소했습니다.” |
| 실습 2 | `random.html` — 랜덤 뽑기 | `prompt()`, `split(',')`, `trim()`, `Math.random()`, `Math.floor()`, 취소 시 “뽑기를 취소했습니다.” |
| 실습 3 | `dom_style.html` — 스타일 변환기 | `getElementById`, `style.color`, `style.fontSize`(32px), `style.backgroundColor`, `display` 숨기기/보이기 토글 |
| 실습 4 | `dom_list.html` — 댓글 추가·삭제 | `createElement('li')`, `appendChild`, `innerHTML`, 클릭 시 `this.parentElement.removeChild(this)` |
| 실습 5 | `event_order.html` — 스마트 피자 주문서 | 체크·수량 변경 시 `onchange`로 총액 실시간 계산, 주소 확인 `onblur`(경고만), 총액 0원이면 `onsubmit`에서 `preventDefault()`로 전송 차단, 성공 시 알림만 |
| 실습 6 | `event_car.html` — 키보드 자동차 | `position: absolute` + `px`, `window.onload`, `window.onkeydown`, `keyCode` 37·38·39·40으로 10px 이동, 스테이지 경계 밖 이탈 방지 |

## 실행 방법

1. 모든 파일을 저장소 루트에 업로드합니다.
2. GitHub의 **Settings → Pages**에서 Branch `main`, Folder `/ (root)`로 배포합니다.
3. `https://yubho9818.github.io/2026-internet/` 에 접속해 포트폴리오의 실습 링크를 확인합니다.
