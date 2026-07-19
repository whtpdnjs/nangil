# 아임웹 코드 위젯 — 상담 팝업

## 아임웹에 붙이는 파일 (이것만)

| 파일 | 용도 |
|------|------|
| **`consult-modal-all-in-one.html`** | 팝업 HTML + CSS + 구글시트 JS 전부 |

### 적용

1. `npm run build`
2. 디자인모드 → **코드 위젯** → PG 페이지 **맨 아래**
3. `consult-modal-all-in-one.html` **전체** 붙여넣기
4. PG 상담 버튼은 `href="#sp-consult"` 유지

다른 상담 위젯(`sp-consult-modal` 커스텀, bridge 단독)은 **넣지 마세요.**

## 빌드 소스 (아임웹에 올리지 않음)

| 경로 | 역할 |
|------|------|
| `custom/sp-consult-modal/` | 팝업 HTML/CSS 원본 |
| `scripts/consult-modal-bridge.js` | 팝업 제어 + 시트 전송 JS (`SHEET_URL`) |

수정 후 `npm run build` → all-in-one 재생성 → 아임웹에 다시 붙여넣기.

## SEO body 코드

코드 위젯 대신 **환경설정 → SEO → body 코드**에 all-in-one을 넣어도 됩니다.
