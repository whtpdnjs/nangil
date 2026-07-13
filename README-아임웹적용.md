# 아임웹 적용 가이드

솔루션페이 PG단말기 페이지 커스텀 위젯 패키지입니다.

## 폴더

`imweb-widgets/custom/pg-w01-hero` ~ `pg-w08-reviews`, `pg-w05-cta`, `sp-consult-modal`  
구글 시트 연동: `imweb-widgets/code/consult-sheet-bridge.html`

자세한 목록: `imweb-widgets/custom/README.md`

## PG 페이지 권장 순서

| 순서 | 위젯 |
|------|------|
| 1 | pg-w01-hero |
| 2 | pg-w02-problems |
| 3 | pg-w06-methods |
| 4 | pg-w04-target |
| 5 | pg-w07-paytypes |
| 6 | pg-w08-reviews |
| 7 | pg-w05-cta |
| 8 | **sp-consult-modal** (상담 팝업 UI — 페이지 맨 아래 1회) |
| 9 | **코드 위젯** (구글 시트 전송 — sp-consult-modal **아래** 1회) |

## 상담 팝업 + 구글 시트 연동

### 방법 A — 코드 위젯 1개만 (커스텀 위젯 저장 안 될 때 **추천**)

1. `npm run build`
2. 디자인모드 → **코드 위젯** → PG 페이지 맨 아래
3. `imweb-widgets/code/consult-modal-all-in-one.html` **전체** 붙여넣기
4. 파일 안 약관 링크 `href="/"` 를 실제 약관 URL로 수정
5. `sp-consult-modal` 커스텀 위젯은 **생략 가능**

### 방법 B — 커스텀 위젯 + 코드 위젯 (2단)

아임웹 **커스텀 위젯**은 외부 URL 전송이 차단됩니다. UI만 커스텀, 전송은 코드 위젯.

#### 1) Apps Script 배포

1. 구글 시트 → **확장 프로그램 → Apps Script** → `scripts/google-sheets-consult.gs` 붙여넣기
2. **배포 → 새 배포 → 웹 앱** (액세스: 모든 사용자)
3. 배포 URL이 `consult-sheet-bridge.html` 안 `SHEET_URL`과 같은지 확인

### 2) 커스텀 위젯 `sp-consult-modal`

`npm run build` 후:

| 칸 | 파일 |
|----|------|
| HTML | `imweb-widgets/custom/sp-consult-modal/widget.html` |
| CSS | `imweb-widgets/custom/sp-consult-modal/widget.css` |
| JS | **비워 두세요** (빈 칸) |

설정: 브랜드색 `#2E5BFF`, 약관페이지 URL

### 3) 코드 위젯 (구글 시트)

디자인모드 → **코드 위젯** 추가 → PG 페이지 **맨 아래**

`imweb-widgets/code/consult-sheet-bridge.html` 전체를 **HTML 칸**에 붙여넣기

## 로컬 미리보기

```bash
npm run dev
# http://localhost:8080/preview-pg.html
```

재생성: `npm run build`

## 공통 디자인

- 브랜드색: `#2E5BFF`
- 배경: `#ffffff` / `#f7f8fa`
- 폰트: `font-family: inherit`
