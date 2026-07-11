# 아임웹 커스텀 위젯 (가이드 준수본)

참고: [커스텀 위젯 만들기](https://imweb.me/qna?mode=faq&q=72611)

## 기존 코드가 안 맞았던 이유

| 위반 | 이전 | 수정 |
|------|------|------|
| HTML/CSS/JS **각 1만 자** | 통합·page CSS가 1만 초과 | **위젯 5개**로 분할, 각 칸 1만 이하 |
| **CDN / @import 폰트** | Pretendard CDN | 제거 → 아임웹 **공통 디자인 폰트** 사용 |
| **위젯 간 ID 호출** | `#ng-consult` 등 | 금지 → 설정패널의 **URL/전화**만 사용 |
| Handlebars 설정패널 | 하드코딩만 | `{{!-- @name ... --}}` + `{{변수}}` |
| 외부 네트워크 | CDN 로드 | 없음 |
| 격리 | 전역 `.ng-*` | 위젯별 `.cw-*` 루트 |

## 위젯 5개 (사이드에 위에서 아래로 배치)

| 폴더 | 내용 | HTML | CSS | JS |
|------|------|------|-----|-----|
| `w01-hero` | 히어로 + 0원 3카드 | OK | OK | OK |
| `w02-products` | PICK 카드(아이템) + 비교표 | OK | OK | OK |
| `w03-industry` | 업종 추천 탭 | OK | OK | OK |
| `w04-tools` | 계산기 + 가이드 | OK | OK | OK |
| `w05-convert` | 절차 + FAQ + CTA | OK | OK | OK |

각 폴더의 `widget.html` / `widget.css` / `widget.js`를 커스텀 위젯 스튜디오 칸에 그대로 붙여넣습니다.

## 스튜디오 적용 순서

1. 아임웹 → **커스텀 위젯 스튜디오** → 새 위젯  
2. HTML / CSS / JS 탭에 해당 파일 내용 붙여넣기  
3. 저장 → **사이트 연동**  
4. 디자인 모드에서 위젯 5개를 홈에 순서대로 삽입  
5. 설정 패널에서 전화·카카오·브랜드색·문구 수정  

### w02 상품 목록
아이템(`products`)에 카드 **3개**를 직접 추가하세요.  
자식 필드: 순위, 뱃지, 태그, 상품명, 설명, 가격문구, 강조 카드

## 폰트
커스텀 위젯은 CDN 금지입니다.  
**SEO > body 코드** 또는 공통 디자인에 Pretendard를 넣고, CSS는 `font-family: inherit`로 따릅니다. ([가이드](https://imweb.me/qna?mode=faq&q=72611))

## 미리보기
로컬: `preview-custom.html` / `preview.html` (Handlebars를 샘플값으로 치환한 정적 미리보기)

## 하지 말 것
- fetch / XHR / CDN / iframe / localStorage  
- 다른 위젯 `id`를 JS로 제어  
- 한 위젯에 HTML·CSS·JS 각각 10,000자 초과  
