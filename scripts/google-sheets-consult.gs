/**
 * 솔루션페이 상담 신청 → Google Sheets 연동
 *
 * 배포 방법:
 * 1. https://docs.google.com/spreadsheets/d/1Q_rh8MQ-k2MYI1AIgs2KIiENtygkLJtx0LRHdj6I-Ig/edit 열기
 * 2. 확장 프로그램 → Apps Script
 * 3. 아래 코드 전체 붙여넣기 후 저장
 * 4. 배포 → 새 배포 → 유형: 웹 앱
 *    - 실행 계정: 나
 *    - 액세스 권한: 모든 사용자
 * 5. 배포 URL을 imweb-widgets/code/consult-sheet-bridge.html 의 SHEET_URL에 넣기
 */

var SHEET_ID = "1Q_rh8MQ-k2MYI1AIgs2KIiENtygkLJtx0LRHdj6I-Ig";

function doPost(e) {
  try {
    var data;
    if (e.postData && e.postData.type === "application/json") {
      data = JSON.parse(e.postData.contents);
    } else {
      data = e.parameter || {};
    }
    var sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];

    var industry = data.industry || "";
    if (industry === "기타" && data.industryOther) {
      industry = data.industryOther;
    }

    if (data.privacy !== "동의" && data.privacy !== "true" && data.privacy !== true) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "privacy required" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    sheet.appendRow([
      data.date || Utilities.formatDate(new Date(), "Asia/Seoul", "yyyy-MM-dd"),
      data.name || "",
      data.phone || "",
      industry
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput("Solution Pay consult API");
}
