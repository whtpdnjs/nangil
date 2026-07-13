# 아임웹 코드 위젯

커스텀 위젯이 저장되지 않을 때 **코드 위젯**으로 적용합니다.

## 추천: 통합 파일 1개

| 파일 | 용도 |
|------|------|
| **`consult-modal-all-in-one.html`** | 팝업 HTML + CSS + 구글시트 JS 전부 포함 |

### 적용 방법

1. `npm run build` 실행
2. 디자인모드 → **코드 위젯** 추가 → PG 페이지 **맨 아래**
3. `consult-modal-all-in-one.html` **전체**를 HTML 칸에 붙여넣기
4. 파일 안 `href="/"` (약관 링크)를 실제 약관 페이지 URL로 수정
5. PG 위젯 상담 버튼은 `href="#sp-consult"` 그대로 사용

`sp-consult-modal` 커스텀 위젯은 **넣지 않아도** 됩니다.

## 2파일 분리 (커스텀 위젯 UI + 코드 JS)

커스텀 위젯 HTML/CSS만 저장되는 경우:

- UI: `sp-consult-modal` (JS 비움)
- 전송: `consult-sheet-bridge.html`

## SEO 공통 코드

코드 위젯 대신 **환경설정 → SEO → body 코드**에 넣어도 동작합니다.  
전 페이지에 팝업이 필요하면 이 방식이 편합니다.
