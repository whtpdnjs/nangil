"""사장님 도구(유틸) 위젯 미리보기 HTML 생성."""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]

WIDGET_ID = "ut-toolbox"

REPLACEMENTS = {
    "{{brandColor}}": "#3182f6",
}

BASE_CSS = """
html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
body {
  margin: 0; padding: 0; background: #fff; color: #191f28;
  font-family: -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
  line-height: 1.5; -webkit-font-smoothing: antialiased;
}
"""


def strip_handlebars_config(text: str) -> str:
    return re.sub(r"^\s*\{\{!--.*?--\}\}\s*\r?\n", "", text, flags=re.MULTILINE)


def render_widget() -> str:
    path = ROOT / "imweb-widgets" / "custom" / WIDGET_ID / "widget.html"
    body = strip_handlebars_config(path.read_text(encoding="utf-8"))
    for key, value in REPLACEMENTS.items():
        body = body.replace(key, value)
    return body.strip()


def main() -> None:
    css = (ROOT / "imweb-widgets" / "custom" / WIDGET_ID / "widget.css").read_text(encoding="utf-8")
    js = (ROOT / "imweb-widgets" / "custom" / WIDGET_ID / "widget.js").read_text(encoding="utf-8").strip()

    html = f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>페이쇽 사장님 도구 — 미리보기</title>
<style>
{BASE_CSS}
{css}
</style>
</head>
<body>
{render_widget()}
<script>
{js}
</script>
</body>
</html>
"""
    out = ROOT / "preview-tools.html"
    out.write_text(html, encoding="utf-8")
    if re.search(r"\{\{!--", html):
        raise SystemExit("Handlebars 설정 주석이 남아 있습니다.")
    if re.search(r"\{\{\{", html):
        raise SystemExit("비이스케이프 {{{ }}} 가 남아 있습니다.")
    print(f"Wrote {out} ({len(html)} bytes)")
    print(f"CSS: {len(css)} chars, JS: {len(js)} chars, HTML body: {len(render_widget())} chars")


if __name__ == "__main__":
    main()
