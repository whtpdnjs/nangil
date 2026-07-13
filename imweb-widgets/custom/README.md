# 아임웹 커스텀 위젯 (가이드 준수본)

참고: [커스텀 위젯 만들기](https://imweb.me/qna?mode=faq&q=72611)

## PG단말기 페이지 (운영 중)

| 폴더 | 내용 | HTML | CSS | JS |
|------|------|------|-----|-----|
| `pg-w01-hero` | 01 PG 히어로 + 핵심 3혜택 | OK | OK | — |
| `pg-w02-problems` | 02 사장님 고민 / 해결 | OK | OK | — |
| `pg-w06-methods` | 03 결제방식 7종 탭 캐러셀 | OK | OK | OK |
| `pg-w04-target` | 04 비사업자·프리랜서 + 수수료 | OK | OK | — |
| `pg-w07-paytypes` | 05 결제수단 통합·마퀴 | OK | OK | — |
| `pg-w08-reviews` | 06 이용 후기 10개 슬라이드 | OK | OK | OK |
| `pg-w05-cta` | 07 FAQ + 상담 CTA | OK | OK | OK |
| `sp-consult-modal` | 상담 팝업 UI (JS 비움) | OK | OK | OK |
| `code/consult-sheet-bridge` | 구글시트 전송 (코드 위젯) | — | — | — |

권장 순서: `pg-w01` → `pg-w02` → `pg-w06` → `pg-w04` → `pg-w07` → `pg-w08` → `pg-w05` → **`sp-consult-modal` (맨 아래 1회)**

로컬 미리보기: `preview-pg.html` (`python scripts/build-preview-pg.py`)

## 사장님 도구 (메인 외 추가 페이지)

| 폴더 | 내용 | HTML | CSS | JS |
|------|------|------|-----|-----|
| `ut-toolbox` | 사장님 도구 모음 (5종 탭 전환) | OK | OK | OK |

- 기본 표시: **일 매출 목표**
- 상단 탭으로 수수료 절감·부가세·손익분기·마진·판매가 전환
- 개별 `ut-*` 폴더는 참고용 소스 (아임웹에는 `ut-toolbox` 1개만 등록)

미리보기: `preview-tools.html` (`python scripts/build-preview-tools.py`)

금액 입력 시 **천 단위 콤마**가 입력란에 자동 표시됩니다.

## 단말기 홈 (참고용)

`w01-hero` ~ `w05-convert` — PG 페이지와 별도. 현재 운영은 PG 위젯만 사용.

각 폴더의 `widget.html` / `widget.css` / `widget.js`를 커스텀 위젯 스튜디오 칸에 붙여넣습니다.

## 하지 말 것
- fetch / XHR / CDN / iframe / localStorage
- 다른 위젯 `id`를 JS로 제어
- HTML·CSS·JS 각 10,000자 초과
- **`{{{ }}}` 비이스케이프 HTML** — XSS 차단됨
