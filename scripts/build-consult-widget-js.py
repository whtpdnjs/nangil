"""상담 위젯 HTML/JS 빌드 (아임웹용 widget.html + widget.js 생성)."""
import html
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
MODAL = ROOT / "imweb-widgets" / "custom" / "sp-consult-modal"
HTML_TPL = MODAL / "widget.html.tpl"
HTML = MODAL / "widget.html"
CORE_JS = MODAL / "widget.core.js"
OUT_JS = MODAL / "widget.js"
TERMS = ROOT / "scripts" / "sp-consult-terms.txt"
EXTRA_MARKER = "__SP_TERMS_EXTRA__"

# 아임웹 커스텀 위젯 HTML은 용량 제한이 있어 요약만 넣습니다.
SHORT_TERMS = """
            <p class="sp-consult__terms-head">개인정보 수집 이용 및 동의</p>
            <p><b>수집 항목</b> 이름, 연락처, 업종</p>
            <p><b>수집 목적</b> PG단말기 상담 및 견적 안내</p>
            <p><b>보유 기간</b> 상담 완료 후 1년 또는 관련 법령에 따른 기간</p>
            <p class="sp-consult__terms-head">개인정보처리방침</p>
            <p>자세한 내용은 코드 위젯(상담 팝업 통합본) 또는 약관 페이지에서 확인하세요.</p>
"""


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


def main() -> None:
    html_tpl = HTML_TPL.read_text(encoding="utf-8")
    # 아임웹 HTML에는 긴 약관 전문을 넣지 않음 (보안·용량 제한)
    html_out = html_tpl.replace(EXTRA_MARKER, SHORT_TERMS.strip())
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
