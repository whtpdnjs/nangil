"""상담 위젯 HTML/JS 빌드 (아임웹용 widget.html + widget.js 생성)."""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
MODAL = ROOT / "imweb-widgets" / "custom" / "sp-consult-modal"
HTML_TPL = MODAL / "widget.html.tpl"
HTML = MODAL / "widget.html"
CORE_JS = MODAL / "widget.core.js"
OUT_JS = MODAL / "widget.js"
EXTRA_MARKER = "__SP_TERMS_EXTRA__"


def main() -> None:
    html_tpl = HTML_TPL.read_text(encoding="utf-8")
    # 아임웹 HTML에는 긴 약관 전문을 넣지 않음 (보안·용량 제한)
    html_out = html_tpl.replace(EXTRA_MARKER, "")
    HTML.write_text(html_out, encoding="utf-8")

    js = CORE_JS.read_text(encoding="utf-8")
    OUT_JS.write_text(js, encoding="utf-8")

    if len(html_out) > 10000:
        raise SystemExit(f"widget.html too long: {len(html_out)} chars")
    if len(js) > 10000:
        raise SystemExit(f"widget.js too long: {len(js)} chars")
    print(f"widget.html: {len(html_out)} chars")
    print(f"widget.js: {len(js)} chars")


if __name__ == "__main__":
    main()
