import { google } from "googleapis";
import type { ContactFormData } from "./validation";
import { SHEET_COLUMN_COUNT, SHEET_HEADERS } from "./validation";

function normalizePrivateKey(raw: string): string {
  let key = raw.trim();

  // Strip wrapping quotes (handles trailing comma from JSON copy-paste)
  if (key.startsWith('"')) key = key.slice(1);
  if (key.endsWith('",')) key = key.slice(0, -2);
  else if (key.endsWith('"')) key = key.slice(0, -1);
  else if (key.endsWith(",")) key = key.slice(0, -1);

  return key.replace(/\\n/g, "\n").trim();
}

function getCredentials() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
    ? normalizePrivateKey(process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY)
    : undefined;
  const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID;

  if (!email || !privateKey || !spreadsheetId) {
    throw new Error(
      "Missing Google Sheets configuration. Set GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY, and GOOGLE_SPREADSHEET_ID."
    );
  }

  return { email, privateKey, spreadsheetId };
}

function getSheetsClient() {
  const { email, privateKey } = getCredentials();

  const auth = new google.auth.JWT({
    email,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  return google.sheets({ version: "v4", auth });
}

function getSheetName() {
  return process.env.GOOGLE_SHEET_NAME || "Submissions";
}

function getLastColumn() {
  return String.fromCharCode(64 + SHEET_COLUMN_COUNT);
}

function sheetRange(range: string) {
  return `${getSheetName()}!${range}`;
}

async function ensureHeaderRow(sheets: ReturnType<typeof getSheetsClient>) {
  const { spreadsheetId } = getCredentials();
  const headerRange = sheetRange(`A1:${getLastColumn()}1`);

  const existing = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: headerRange,
  });

  if (!existing.data.values?.length) {
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: headerRange,
      valueInputOption: "RAW",
      requestBody: {
        values: [Array.from(SHEET_HEADERS)],
      },
    });
  }
}

export async function appendSubmission(data: ContactFormData): Promise<void> {
  const sheets = getSheetsClient();
  const { spreadsheetId } = getCredentials();

  await ensureHeaderRow(sheets);

  const row = [
    new Date().toISOString(),
    data.nameInHighSchool,
    data.presentName,
    data.spousePartnerName || "",
    data.email,
    data.address,
    data.phone || "",
    data.additionalInfo || "",
  ];

  const appendRange = sheetRange(`A:${getLastColumn()}`);

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: appendRange,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [row],
    },
  });
}
