# 상담 팝업 — 아임웹 적용 (2단 구성)

아임웹 **커스텀 위젯**은 외부 전송(fetch, iframe, 구글 URL form 등)이 **금지**됩니다.  
그래서 **UI는 커스텀 위젯**, **구글 시트 전송은 코드 위젯**으로 나눕니다.

## 1단계: 커스텀 위젯 `sp-consult-modal`

`npm run build` 후 아래를 붙여넣습니다.

| 칸 | 파일 | 비고 |
|----|------|------|
| HTML | `widget.html` | |
| CSS | `widget.css` | |
| JS | **비워 두세요** | `widget.js`는 빈 파일 |

설정 패널:
- **브랜드색**: `#2E5BFF`
- **약관페이지**: 이용약관 페이지 URL

## 2단계: 코드 위젯 (구글 시트 연동)

디자인모드 → **코드 위젯** 추가 → PG 페이지 **맨 아래**

`imweb-widgets/code/consult-sheet-bridge.html` 내용을 **HTML 칸**에 붙여넣기.

> 커스텀 위젯보다 **아래**에 두세요.

## 상담 버튼

PG 위젯 버튼은 `href="#sp-consult"` 로 연결되어 있습니다.

## 로컬 미리보기

`preview-pg.html` — 코드 위젯 스크립트가 포함된 상태로 빌드됩니다.

## Apps Script

`scripts/google-sheets-consult.gs` 를 시트 Apps Script에 붙여넣고 웹앱 배포하세요.
