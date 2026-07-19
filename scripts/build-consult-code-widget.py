"""상담 팝업 전체를 아임웹 코드 위젯 1개로 생성."""
import pathlib
import re
import html as html_lib

ROOT = pathlib.Path(__file__).resolve().parents[1]
MODAL = ROOT / "imweb-widgets" / "custom" / "sp-consult-modal"
OUT = ROOT / "imweb-widgets" / "code" / "consult-modal-all-in-one.html"
TERMS = ROOT / "scripts" / "sp-consult-terms.txt"

SHEET_URL = (
    "https://script.google.com/macros/s/"
    "AKfycbw2G8HrWvs3LXK0SfdIKmzR4YkZW73VCVKf4L0LHTzeIWG177Nh7JJ7r-_Vd4O13msJ/exec"
)
TERMS_URL = "/"  # 약관 페이지 URL로 바꾸세요
BRAND_COLOR = "#2E5BFF"
EXTRA_MARKER = "__SP_TERMS_EXTRA__"


def terms_to_html(text: str) -> str:
    parts: list[str] = []
    for block in re.split(r"\n\s*\n", text.strip()):
        block = block.strip()
        if not block:
            continue
        lines = [ln.strip() for ln in block.splitlines() if ln.strip()]
        if not lines:
            continue
        title = lines[0]
        body = "<br>".join(html_lib.escape(ln) for ln in lines[1:])
        if title.startswith("■"):
            parts.append(
                f'<p class="sp-consult__terms-head">{html_lib.escape(title.lstrip("■ ").strip())}</p>'
            )
            if body:
                parts.append(f"<p>{body}</p>")
        elif re.match(r"^제\d+조", title) or title.startswith("부칙"):
            parts.append(f"<p><b>{html_lib.escape(title)}</b>" + (f"<br>{body}" if body else "") + "</p>")
        else:
            parts.append("<p>" + "<br>".join(html_lib.escape(ln) for ln in lines) + "</p>")
    return "\n".join(parts)


def main() -> None:
    css = (MODAL / "widget.css").read_text(encoding="utf-8")
    html = (MODAL / "widget.html.tpl").read_text(encoding="utf-8")
    html = re.sub(r"^\s*\{\{!--.*?--\}\}\s*\r?\n", "", html, flags=re.MULTILINE)
    html = html.replace("{{brandColor}}", BRAND_COLOR)
    html = html.replace("{{termsUrl}}", TERMS_URL)
    terms_html = terms_to_html(TERMS.read_text(encoding="utf-8"))
    html = html.replace(EXTRA_MARKER, terms_html)

    bridge = (ROOT / "scripts" / "consult-modal-bridge.js").read_text(encoding="utf-8")
    # 파일 상단 주석 제거 후 본문만 사용
    script = bridge.strip()
    if script.startswith("/**"):
        script = script.split("*/", 1)[1].strip()

    out = f"""<!-- 페이쇽 상담 팝업 — 아임웹 코드 위젯 (이 파일만 HTML 칸에 붙여넣기) -->
<!-- PG 페이지 맨 아래 1회. 커스텀 위젯 sp-consult-modal / bridge 파일은 아임웹에 올리지 않습니다. -->
<style>
{css}
</style>

{html}

<script>
{script}
</script>
"""
    OUT.write_text(out, encoding="utf-8")
    print(f"Wrote {OUT} ({len(out)} chars)")


if __name__ == "__main__":
    main()
