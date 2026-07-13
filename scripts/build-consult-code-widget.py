"""상담 팝업 전체를 아임웹 코드 위젯 1개로 생성."""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
MODAL = ROOT / "imweb-widgets" / "custom" / "sp-consult-modal"
OUT = ROOT / "imweb-widgets" / "code" / "consult-modal-all-in-one.html"

SHEET_URL = (
    "https://script.google.com/macros/s/"
    "AKfycbzf99Wmy_b1HnWSxA62QIv7yTNPGb0QAHLTvs1JPcgxf9n2jj_1i4WEtU76tK_dhAaK/exec"
)
TERMS_URL = "/"  # 약관 페이지 URL로 바꾸세요
BRAND_COLOR = "#2E5BFF"


def main() -> None:
    css = (MODAL / "widget.css").read_text(encoding="utf-8")
    html = (MODAL / "widget.html").read_text(encoding="utf-8")
    html = html.replace("{{!-- @name brandColor @type color-picker @default #2E5BFF @label \"브랜드색\" --}}\n", "")
    html = html.replace("{{!-- @name termsUrl @type outlined-textfield @default / @label \"약관페이지\" --}}\n\n", "")
    html = html.replace("{{brandColor}}", BRAND_COLOR)
    html = html.replace("{{termsUrl}}", TERMS_URL)

    bridge = (ROOT / "imweb-widgets" / "code" / "consult-sheet-bridge.html").read_text(encoding="utf-8")
    script = bridge.split("<script>", 1)[1].rsplit("</script>", 1)[0].strip()

    out = f"""<!-- 솔루션페이 상담 팝업 — 아임웹 코드 위젯 (HTML 칸에 전체 붙여넣기) -->
<!-- PG 페이지 맨 아래 1회. sp-consult-modal 커스텀 위젯 없이 이 파일만 사용해도 됩니다. -->
<!-- 약관 URL: TERMS_URL 주석 위치 / SHEET_URL 은 Apps Script 배포 주소 -->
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
