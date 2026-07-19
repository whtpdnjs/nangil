"""PG 미리보기 HTML 생성. Handlebars 설정 주석은 브라우저에 노출되지 않도록 제거."""
import html
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]

WIDGETS = [
    ("pg-w01-hero", "01 Hero", "PG 히어로"),
    ("pg-w02-problems", "02 Problems", "고민/해결"),
    ("pg-w03-devices", "03 Devices", "계약 비교"),
    ("pg-w06-methods", "04 Methods", "결제방식"),
    ("pg-w04-target", "05 Target", "비사업자"),
    ("pg-w07-paytypes", "06 Paytypes", "결제수단"),
    ("pg-w08-reviews", "07 Reviews", "이용 후기"),
    ("pg-w05-cta", "08 CTA", "FAQ/상담"),
]

WIDGET_SCOPE = {
    "pg-w01-hero": "#pg-w01-hero",
    "pg-w02-problems": "#pg-w02-problems",
    "pg-w03-devices": "#pg-w03-devices",
    "pg-w04-target": "#pg-w04-target",
    "pg-w06-methods": "#pg-w06-methods",
    "pg-w07-paytypes": "#pg-w07-paytypes",
    "pg-w08-reviews": "#pg-w08-reviews",
    "pg-w05-cta": "#pg-w05-cta",
}

REPLACEMENTS = {
    "{{brandColor}}": "#2E5BFF",
    "{{secondaryUrl}}": "#pg-w06-methods",
    "{{eyebrow}}": "PG단말기 전문 · 페이쇽",
    "{{titleMain}}": "안전한 PG단말기로",
    "{{titleAccent}}": "사장님께 보답합니다",
    "{{desc}}": "페이쇽은 사장님만을 생각합니다. 정산·세금·수수료까지 깔끔하게 해결해 드립니다.",
    "{{primaryLabel}}": "상담 신청하기",
    "{{secondaryLabel}}": "서비스 알아보기",
    "{{solutionTitle}}": "페이쇽이 모두 해결해 드립니다!",
    "{{sectionMain}}": "",
    "{{sectionAccent}}": "",
    "{{ctaMain}}": "안전한 PG단말기",
    "{{ctaAccent}}": "지금 상담하세요",
    "{{phone}}": "1522-0000",
    "{{kakaoUrl}}": "https://open.kakao.com/o/soBlt8Di",
    "{{telegramUrl}}": "https://t.me/kjs10001",
    "{{sectionTitle}}": "사장님 이용 후기",
    "{{sectionDesc}}": "페이쇽 PG단말기를 쓰고 계신 분들의 이야기입니다",
    "{{sheetDeployId}}": "AKfycbw2G8HrWvs3LXK0SfdIKmzR4YkZW73VCVKf4L0LHTzeIWG177Nh7JJ7r-_Vd4O13msJ",
    "{{termsUrl}}": "/",
    "{{logoUrl}}": "assets/payshok-logo.png",
    "{{img1Url}}": "assets/pg-terminal-01-cut.png",
    "{{img2Url}}": "assets/pg-terminal-02-cut.png",
    "{{ctaLabel}}": "내 업종 비용 상담",
}

WIDGET_FIELDS = {
    "pg-w02-problems": {
        "{{sectionMain}}": "PG 단말기,",
        "{{sectionAccent}}": "고민은 이제 그만!",
    },
    "pg-w03-devices": {
        "{{eyebrow}}": "요금이 투명한 PG",
        "{{titleMain}}": "월 이용료",
        "{{titleAccent}}": "1대 11,000원",
        "{{desc}}": "숨은 옵션·복잡한 약정 대신, 단말기 1대당 월 이용료가 명확합니다.",
        "{{ctaLabel}}": "내 업종 비용 상담",
    },
    "pg-w04-target": {
        "{{sectionMain}}": "비사업자도 프리랜서도,",
        "{{sectionAccent}}": "카드 결제 즉시 OK!",
    },
}

STICKY = (
    '<div class="pg-sticky">'
    '<a class="is-kakao" href="https://open.kakao.com/o/soBlt8Di" target="_blank" rel="noopener">'
    '<svg class="pg-cta__ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.48 3 2 6.58 2 11c0 2.8 1.86 5.26 4.66 6.66-.15.55-.96 3.47-.99 3.7 0 0-.02.17.09.24.11.07.24.01.24.01.32-.04 3.7-2.44 4.28-2.84.56.08 1.14.12 1.72.12 5.52 0 10-3.58 10-8S17.52 3 12 3z"/></svg>'
    "카톡</a>"
    '<a class="is-telegram" href="https://t.me/kjs10001" target="_blank" rel="noopener">'
    '<svg class="pg-cta__ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.8 3.3c-.3-.3-.8-.3-1.2-.2L2.7 10.2c-.5.2-.7.6-.6 1 .1.4.5.7 1 .7l4.7-.2 1.8 5.6c.1.4.5.6.9.6.3 0 .6-.2.7-.5l2.1-3.9 4.9 3.6c.2.1.4.2.6.2.2 0 .5-.1.6-.3.2-.2.3-.5.2-.8L22 4.3c.1-.4 0-.8-.2-1zM8.6 12.6l8.4-5.2-6.5 6.1-.3 2.5-1.6-3.4z"/></svg>'
    "텔레</a>"
    '<a class="is-main" href="#sp-consult">상담 신청</a>'
    "</div>"
)

BASE_CSS = """
html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}
body {
  margin: 0;
  padding: 0;
  background: #fff;
  color: #191f28;
  font-family: -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
body.has-section-bar {
  padding-top: 36px;
  scroll-padding-top: 44px;
}
.pg-preview-section + .pg-preview-section {
  border-top: 1px solid #eef0f3;
}
"""

EXTRA_CSS = """
.pg-preview-section { position: relative; overflow: hidden; }
.pg-section-badge { display: none; }
.pg-section-bar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 10000;
  display: flex; align-items: center; justify-content: center;
  padding: 8px 16px; background: rgba(25,31,40,.9); color: #fff;
  font-size: 12px; backdrop-filter: blur(8px);
}
.pg-section-bar__label { font-weight: 700; color: #93c5fd; }
.pg-section-bar__hint { display: none; }
.pg-section-nav {
  position: fixed; right: 8px; top: 50%; transform: translateY(-50%); z-index: 9999;
  display: flex; flex-direction: column; gap: 2px; padding: 6px;
  border-radius: 10px; background: rgba(255,255,255,.95);
  border: 1px solid #e5e8eb; box-shadow: 0 4px 20px rgba(25,31,40,.08);
  max-height: calc(100vh - 80px); overflow-y: auto;
}
.pg-section-nav button {
  display: block; padding: 5px 8px; border: none; border-radius: 6px;
  background: transparent; color: #6b7684; font-family: inherit;
  font-size: 10px; font-weight: 700; text-align: left; white-space: nowrap; cursor: pointer;
}
.pg-section-nav button:hover { background: #e8f1fe; color: #3182f6; }
.pg-section-nav button.is-active { background: #3182f6; color: #fff; }
@media (max-width: 900px) { .pg-section-nav { display: none; } }
"""

SCROLL_JS = """(function(){
  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-section-label]'));
  if (!sections.length) return;
  var nav = document.getElementById('pg-section-nav');
  var current = document.getElementById('pg-section-current');
  var activeId = '';
  sections.forEach(function(sec, idx){
    var label = sec.getAttribute('data-section-label') || sec.id;
    var num = String(idx + 1);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = num;
    btn.title = label;
    btn.setAttribute('data-target', sec.id);
    btn.addEventListener('click', function(){ sec.scrollIntoView({behavior:'smooth',block:'start'}); });
    nav.appendChild(btn);
  });
  function setActive(id){
    if (!id || id === activeId) return;
    activeId = id;
    var sec = document.getElementById(id);
    if (sec && current) current.textContent = sec.getAttribute('data-section-label') || id;
    nav.querySelectorAll('button').forEach(function(btn){
      btn.classList.toggle('is-active', btn.getAttribute('data-target') === id);
    });
  }
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){ if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });
    sections.forEach(function(sec){ observer.observe(sec); });
  } else { setActive(sections[0].id); }
})();"""


def _find_block_end(text: str, start: int) -> int:
    depth = 0
    i = start
    while i < len(text):
        if text[i] == "{":
            depth += 1
        elif text[i] == "}":
            depth -= 1
            if depth == 0:
                return i
        i += 1
    return len(text) - 1


def scope_css(css: str, scope: str) -> str:
    """미리보기 병합 시 위젯별 CSS 충돌 방지."""
    css = css.strip()
    out: list[str] = []
    i = 0
    n = len(css)
    while i < n:
        while i < n and css[i].isspace():
            i += 1
        if i >= n:
            break
        if css.startswith("/*", i):
            end = css.find("*/", i) + 2
            out.append(css[i:end])
            i = end
            continue
        if css[i] == "@":
            at_end = css.find("{", i)
            if at_end == -1:
                break
            header = css[i : at_end + 1]
            body_end = _find_block_end(css, at_end)
            body = css[at_end + 1 : body_end]
            if header.startswith("@keyframes") or header.startswith("@font-face"):
                out.append(css[i : body_end + 1])
            elif header.startswith("@media") or header.startswith("@supports"):
                out.append(header + scope_css(body, scope) + "}")
            else:
                out.append(css[i : body_end + 1])
            i = body_end + 1
            continue
        rule_end = css.find("{", i)
        if rule_end == -1:
            break
        selectors = css[i:rule_end].strip()
        block_end = _find_block_end(css, rule_end)
        block = css[rule_end : block_end + 1]
        if not selectors.startswith("@"):
            scoped = ",\n".join(
                f"{scope} {part.strip()}"
                for part in selectors.split(",")
                if part.strip() and not part.strip().startswith(scope)
            )
            out.append(scoped + block)
        else:
            out.append(css[i : block_end + 1])
        i = block_end + 1
    return "\n".join(out)


def strip_handlebars_config(text: str) -> str:
    return re.sub(r"^\s*\{\{!--.*?--\}\}\s*\r?\n", "", text, flags=re.MULTILINE)


def preview_terms_extra() -> str:
    terms_path = ROOT / "scripts" / "sp-consult-terms.txt"
    terms = terms_path.read_text(encoding="utf-8").strip()
    parts: list[str] = []
    for block in re.split(r"\n\s*\n", terms):
        block = block.strip()
        if not block:
            continue
        lines = [ln.strip() for ln in block.splitlines() if ln.strip()]
        if not lines:
            continue
        title = lines[0]
        body = "<br>".join(html.escape(ln) for ln in lines[1:])
        if title.startswith("■"):
            parts.append(f'<p class="sp-consult__terms-head">{html.escape(title.lstrip("■ ").strip())}</p>')
            if body:
                parts.append(f"<p>{body}</p>")
        elif re.match(r"^제\d+조", title) or title.startswith("부칙"):
            parts.append(f"<p><b>{html.escape(title)}</b>" + (f"<br>{body}" if body else "") + "</p>")
        else:
            parts.append("<p>" + "<br>".join(html.escape(ln) for ln in lines) + "</p>")
    return "\n".join(parts)


def render_consult_modal() -> str:
    path = ROOT / "imweb-widgets" / "custom" / "sp-consult-modal" / "widget.html.tpl"
    body = strip_handlebars_config(path.read_text(encoding="utf-8"))
    body = body.replace("__SP_TERMS_EXTRA__", preview_terms_extra())
    for key, value in REPLACEMENTS.items():
        body = body.replace(key, value)
    return body.strip()


def render_widget(widget_id: str) -> str:
    path = ROOT / "imweb-widgets" / "custom" / widget_id / "widget.html"
    body = strip_handlebars_config(path.read_text(encoding="utf-8"))
    fields = {**REPLACEMENTS, **WIDGET_FIELDS.get(widget_id, {})}
    for key, value in fields.items():
        body = body.replace(key, value)
    body = re.sub(r"\{\{#if showSticky\}\}[\s\S]*?\{\{/if\}\}", STICKY, body)
    return body.strip()


def main() -> None:
    css_parts = [BASE_CSS]
    for widget_id, _, _ in WIDGETS:
        css = (ROOT / "imweb-widgets" / "custom" / widget_id / "widget.css").read_text(encoding="utf-8")
        scope = WIDGET_SCOPE[widget_id]
        css_parts.append(f"/* {widget_id} */\n{scope_css(css, scope)}")

    consult_css = (ROOT / "imweb-widgets" / "custom" / "sp-consult-modal" / "widget.css").read_text(encoding="utf-8")
    css_parts.append(f"/* sp-consult-modal */\n{consult_css}")

    js_parts = []
    bridge_path = ROOT / "scripts" / "consult-modal-bridge.js"
    bridge = bridge_path.read_text(encoding="utf-8").strip()
    if bridge.startswith("/**"):
        bridge = bridge.split("*/", 1)[1].strip()
    js_parts.append(f"/* consult-modal-bridge */\n{bridge}")
    for widget_id, _, _ in WIDGETS:
        js_path = ROOT / "imweb-widgets" / "custom" / widget_id / "widget.js"
        js = js_path.read_text(encoding="utf-8").strip()
        if js:
            js_parts.append(f"/* {widget_id} */\n{js}")

    sections = []
    for widget_id, badge, label in WIDGETS:
        sections.append(
            f'<section class="pg-preview-section" id="{widget_id}" data-section-label="{badge} · {label}">\n'
            f'  <span class="pg-section-badge" aria-hidden="true">{badge}</span>\n'
            f"  {render_widget(widget_id)}\n"
            f"</section>"
        )

    html = f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>페이쇽 PG단말기 — 미리보기</title>
<style>
{chr(10).join(css_parts)}
{EXTRA_CSS}
</style>
</head>
<body class="has-section-bar">
<div class="pg-section-bar" id="pg-section-bar" aria-live="polite">
  <span class="pg-section-bar__label" id="pg-section-current">01 Hero · PG 히어로</span>
</div>
<nav class="pg-section-nav" id="pg-section-nav" aria-label="섹션 이동"></nav>
{chr(10).join(sections)}
{render_consult_modal()}
<script>
{chr(10).join(js_parts)}
{SCROLL_JS}
</script>
</body>
</html>
"""
    out = ROOT / "preview-pg.html"
    out.write_text(html, encoding="utf-8")
    if re.search(r"\{\{!--", html):
        raise SystemExit("Handlebars 설정 주석이 남아 있습니다.")
    if re.search(r"\{\{\{", html):
        raise SystemExit("비이스케이프 {{{ }}} 가 남아 있습니다.")
    print(f"Wrote {out} ({len(html)} bytes)")


if __name__ == "__main__":
    main()
