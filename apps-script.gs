/**
 * DÁN TOÀN BỘ FILE NÀY VÀO GOOGLE APPS SCRIPT
 * (Trong Google Sheet: Tiện ích mở rộng > Apps Script)
 *
 * Sheet cần có 1 tab tên đúng là "Log" với hàng tiêu đề:
 * Timestamp | Action | Detail | Page
 *
 * Sau khi dán code:
 * 1. Bấm "Triển khai" (Deploy) > "Triển khai mới" (New deployment)
 * 2. Chọn loại: Web app
 * 3. Execute as: Me
 * 4. Who has access: Anyone
 * 5. Deploy > copy URL, dán vào CONFIG.LOG_WEBHOOK_URL trong assets/app.js
 */

const LOG_SHEET_NAME = "Log";

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(LOG_SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(LOG_SHEET_NAME);
      sheet.appendRow(["Timestamp", "Action", "Detail", "Page"]);
    }

    const data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.action || "",
      data.detail || "",
      data.page || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "Log endpoint hoạt động bình thường." }))
    .setMimeType(ContentService.MimeType.JSON);
}
