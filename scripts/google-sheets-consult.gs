/**
 * 페이쇽(PayShok) 상담 신청 → Google Sheets 연동
 *
 * 배포 방법:
 * 1. https://docs.google.com/spreadsheets/d/1u8AuRdF37zE0_QFjvhPWE30pd4bpVJUTq4mz5oPvgYE/edit 열기
 * 2. 1행에 헤더 입력: 날짜 | 이름 | 연락처 | 업종 | 개인정보동의
 * 3. 확장 프로그램 → Apps Script
 * 4. 아래 코드 전체 붙여넣기 후 저장
 * 5. 배포 → 새 배포 → 유형: 웹 앱
 *    - 실행 계정: 나
 *    - 액세스 권한: 모든 사용자
 * 6. 배포 URL을 imweb-widgets/code 파일들의 SHEET_URL에 넣기
 */

var SHEET_ID = "1u8AuRdF37zE0_QFjvhPWE30pd4bpVJUTq4mz5oPvgYE";

function doPost(e) {
  try {
    var data;
    if (e.postData && e.postData.type === "application/json") {
      data = JSON.parse(e.postData.contents);
    } else {
      data = e.parameter || {};
    }
    var sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    ensureHeaders_(sheet);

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
      industry,
      "동의"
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
  return ContentService.createTextOutput("PayShok consult API");
}

/** 1행이 비어 있으면 헤더를 넣습니다. */
function ensureHeaders_(sheet) {
  var first = sheet.getRange(1, 1, 1, 5).getValues()[0];
  var empty = first.every(function (v) {
    return String(v || "").trim() === "";
  });
  if (empty) {
    sheet.getRange(1, 1, 1, 5).setValues([
      ["날짜", "이름", "연락처", "업종", "개인정보동의"]
    ]);
  }
}

/** Apps Script 편집기에서 한 번 실행해 시트를 확인할 때 사용 */
function setupSheet() {
  var sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  ensureHeaders_(sheet);
}
