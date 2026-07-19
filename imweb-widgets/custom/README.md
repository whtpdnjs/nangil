# 아임웹 커스텀 위젯

참고: [커스텀 위젯 만들기](https://imweb.me/qna?mode=faq&q=72611)

## PG단말기 페이지 (운영)

| 폴더 | 내용 |
|------|------|
| `pg-w01-hero` | 01 PG 히어로 |
| `pg-w02-problems` | 02 사장님 고민 / 해결 |
| `pg-w03-devices` | 03 월 이용료 11,000원 비교 + 단말기 연출 |
| `pg-w06-methods` | 04 결제방식 탭 캐러셀 |
| `pg-w04-target` | 05 비사업자·프리랜서 |
| `pg-w07-paytypes` | 06 결제수단 |
| `pg-w08-reviews` | 07 이용 후기 |
| `pg-w05-cta` | 08 FAQ + 상담 CTA |

권장 순서: `pg-w01` → `pg-w02` → `pg-w03` → `pg-w06` → `pg-w04` → `pg-w07` → `pg-w08` → `pg-w05` → **코드 위젯 all-in-one**

`pg-w03-devices` 이미지: 아임웹에 누끼 PNG 업로드 후 설정 **단말기1/2 이미지URL**에 주소 입력  
로컬 파일: `assets/pg-terminal-01-cut.png`, `assets/pg-terminal-02-cut.png`

상담 팝업: `imweb-widgets/code/consult-modal-all-in-one.html` 만 코드 위젯에 붙여넣기.

로컬 미리보기: `preview-pg.html` (`npm run build:pg`)

## 사장님 도구

| 폴더 | 내용 |
|------|------|
| `ut-toolbox` | 사장님 도구 모음 (5종 탭) |

미리보기: `preview-tools.html` (`npm run build:tools`)

## 빌드 전용 (아임웹에 올리지 않음)

| 폴더 | 역할 |
|------|------|
| `sp-consult-modal` | all-in-one 생성용 HTML/CSS 원본 |

## 하지 말 것
- fetch / XHR / CDN / iframe / localStorage
- 다른 위젯 `id`를 JS로 제어
- HTML·CSS·JS 각 10,000자 초과
- **`{{{ }}}` 비이스케이프 HTML** — XSS 차단됨
