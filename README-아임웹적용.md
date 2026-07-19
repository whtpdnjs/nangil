# 아임웹 적용 가이드

페이쇽 PG단말기 페이지 커스텀 위젯 패키지입니다.

## 폴더

- PG 위젯: `imweb-widgets/custom/pg-w01-hero` ~ `pg-w08-reviews`, `pg-w05-cta`
- 상담 팝업: `imweb-widgets/code/consult-modal-all-in-one.html` **(이것만 아임웹에 붙임)**

자세한 목록: `imweb-widgets/custom/README.md`

## PG 페이지 권장 순서

| 순서 | 위젯 |
|------|------|
| 1 | pg-w01-hero |
| 2 | pg-w02-problems |
| 3 | pg-w03-devices |
| 4 | pg-w06-methods |
| 5 | pg-w04-target |
| 6 | pg-w07-paytypes |
| 7 | pg-w08-reviews |
| 8 | pg-w05-cta |
| 9 | **코드 위젯** `consult-modal-all-in-one.html` (맨 아래 1회) |

## 상담 팝업 + 구글 시트

1. `npm run build`
2. 디자인모드 → **코드 위젯** → PG 페이지 **맨 아래**
3. `imweb-widgets/code/consult-modal-all-in-one.html` **전체** 붙여넣기
4. (선택) 파일 안 약관 링크 `href="/"` 를 실제 약관 URL로 수정

### Apps Script 배포

시트: https://docs.google.com/spreadsheets/d/1u8AuRdF37zE0_QFjvhPWE30pd4bpVJUTq4mz5oPvgYE/edit

1. **확장 프로그램 → Apps Script** → `scripts/google-sheets-consult.gs` 붙여넣기
2. **배포 → 새 배포 → 웹 앱** (실행: 나 / 액세스: 모든 사용자)
3. 배포 URL을 `scripts/consult-modal-bridge.js` 의 `SHEET_URL`에 넣고 `npm run build`

> `sp-consult-modal` · 예전 bridge 파일은 **아임웹에 올리지 않습니다.** 빌드용 소스입니다.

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
