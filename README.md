# 인터넷활용 11주차 실습 - JavaScript 코어 객체

광운대학교 인터넷활용 11주차 실습 자료를 바탕으로 제작한 포트폴리오 웹사이트입니다.

## 파일 구성

- `index.html`: GitHub Pages 기본 접속 페이지
- `portfolio.html`: 실습 작품 목록 및 각 페이지 연결
- `dday.html`: Date 객체를 활용한 D-Day 계산기
- `random.html`: String, Array, Math 객체를 활용한 랜덤 뽑기
- `style.css`: 전체 페이지 공통 디자인

## 실행 방법

1. 저장소에 모든 파일을 업로드합니다.
2. `index.html`을 열거나 GitHub Pages를 활성화합니다.
3. 포트폴리오에서 각 실습 링크를 눌러 기능을 확인합니다.

## GitHub Pages 설정

저장소의 **Settings → Pages**로 이동합니다.
- Build and deployment: Deploy from a branch
- Branch: `main`
- Folder: `/ (root)`
- Save를 누른 뒤 생성된 주소로 접속합니다.

## 실습에서 사용한 JavaScript 기능

### D-Day 계산기
`new Date()`, `prompt()`, `parseInt()`, `getTime()`, `Math.ceil()`, `Math.abs()`, `document.write()`

### 랜덤 뽑기
`prompt()`, `String.split(',')`, `Array.length`, `Math.random()`, `Math.floor()`, `String.trim()`, `document.write()`

> 참고: 과제의 학습 목표에 맞춰 `document.write()`를 사용했습니다. 실제 웹 서비스에서는 DOM 조작 방식이 더 안전하고 일반적으로 권장됩니다.
