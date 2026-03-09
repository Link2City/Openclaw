const { google } = require('googleapis');

function getSheetsClient() {
  if (
    !process.env.GOOGLE_CLIENT_EMAIL ||
    !process.env.GOOGLE_PRIVATE_KEY ||
    !process.env.GOOGLE_SHEET_ID
  ) {
    return null;
  }

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n')
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets']
  });

  return google.sheets({ version: 'v4', auth });
}

async function writeLeadToSheets({ payload, extracted, dnc, targetTab }) {
  const sheets = getSheetsClient();

  if (!sheets) {
    console.log('Google Sheets not configured yet. Skipping sheet write.');
    return;
  }

  const row = [
    new Date().toISOString(),
    extracted.ownerName || '',
    extracted.phone || '',
    extracted.address || '',
    extracted.county || '',
    extracted.state || '',
    extracted.apn || '',
    extracted.askingPrice || '',
    extracted.wantsCall ?? '',
    extracted.requestedEmail ?? '',
    extracted.objectionType || '',
    extracted.isPositiveLead ?? '',
    extracted.isMortgageDefaultLead ?? '',
    dnc.isDnc ?? '',
    dnc.matchedKeyword || '',
    extracted.messageSummary || '',
    JSON.stringify(payload)
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range: `${targetTab}!A1`,
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [row]
    }
  });
}

module.exports = { writeLeadToSheets };
