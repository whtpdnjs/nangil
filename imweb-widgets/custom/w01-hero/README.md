# w01 위젯이 안 만들어질 때 — 가이드 준수 재작성

기준: [커스텀 위젯 만들기 1-1 / 1-2](https://imweb.me/qna?mode=faq&q=72611)

## 이번에 고친 것 (저장 실패 원인)

| 문제 | 이전 | 지금 |
|------|------|------|
| `@default`에 HTML·따옴표 | `@default "<p>..."` 파서 깨짐 | 평문만, 따옴표 없음 |
| `text-editor` / `{{{triple}}}` | HTML 에디터 | `outlined-textfield` + `{{변수}}` |
| `item` / `{{#each}}` | 생성 시 파싱 실패 가능 | **제거**, 0원 카드는 고정 HTML |
| JS | (비었음) | **완전 빈 칸** |
| CDN / fetch / 위젯간 ID | 없음 | 없음 |
| `font-family` | 없음 | `inherit` + `.cw-hero` 스코프 |
| 클래스명 | `.title`, `.btn` 등 범용 | `.cw-*` 접두사 (아임웹 CSS 충돌 방지) |
| width | 100% | 100% |
| 글자 수 | 1만 이하 | 1만 이하 |

## 넣는 순서 (중요)

### A. 먼저 스모크 테스트 (저장되는지 확인)

1. 새 커스텀 위젯 생성  
2. HTML ← `SMOKE-TEST.html`  
3. CSS ← `SMOKE-TEST.css`  
4. JS ← **비움**  
5. 저장  

이게 되면 스튜디오/계정은 정상입니다.

### B. 본 위젯

1. HTML ← `widget.html`  
2. CSS ← `widget.css`  
3. JS ← **비움** (파일도 비어 있음)  
4. 저장 → 사이트 연동  

## 가이드 체크리스트

- [x] HTML / CSS / JS 각 1만 자 이하  
- [x] 12컬럼 100% width (`.hero { width:100% }`)  
- [x] `@media`로 PC/모바일 한 위젯 처리 (모바일 전용 섹션 사용 안 함)  
- [x] CSS에 `font-family` 미선언 → 공통 디자인 폰트  
- [x] CDN / fetch / XHR / localStorage / iframe / 위젯간 ID 없음  
- [x] Handlebars: `{{!-- @name ... --}}` + `{{변수}}`  
- [x] `@default`는 가이드처럼 **따옴표 없는 기본값**, `@label`만 `"라벨"`  
