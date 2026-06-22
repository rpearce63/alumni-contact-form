# Alumni Contact Form

A simple web form that lets alumni submit their contact information. Submissions are appended to a private Google Spreadsheet — there is no way for visitors to search or view other people's entries.

## How it works

- Visitors open the public form link and enter their own details.
- The form POSTs to a server-side API route (`/api/submit`).
- The API validates the data and appends a row to your Google Sheet using a service account.
- **No read endpoints exist** — users cannot list, search, or retrieve submissions.

## Setup

### 1. Google Cloud & Service Account

1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create a project (or use an existing one).
3. Enable the **Google Sheets API** for the project.
4. Go to **IAM & Admin → Service Accounts** and create a service account.
5. Create a JSON key for the service account and download it.

### 2. Google Spreadsheet

1. Create a new Google Spreadsheet.
2. Share it with the service account email (from the JSON key, field `client_email`) as **Editor**.
3. Copy the spreadsheet ID from the URL:
   `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
4. Optionally rename the first tab to `Submissions` (or set `GOOGLE_SHEET_NAME` in env).

The app will create the header row automatically on the first submission.

### 3. Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Description |
|----------|-------------|
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | `client_email` from the JSON key |
| `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` | `private_key` from the JSON key |
| `GOOGLE_SPREADSHEET_ID` | ID from the spreadsheet URL |
| `GOOGLE_SHEET_NAME` | (optional) Tab name, default `Submissions` |

### 4. Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Deploy (Vercel recommended)

1. Push the repo to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Add the same environment variables in the Vercel project settings.
4. Deploy — share the production URL with alumni.

## Form fields

| Field | Required |
|-------|----------|
| Name in High School (Last Name, First Name) | Yes |
| Present Name | Yes |
| Spouse or Partner's Name | No |
| Email | Yes |
| Address | Yes |
| Phone Number | No |
| Additional Information You May Want To Share | No |

## Privacy

- The spreadsheet is only accessible to you (and the service account).
- The web app exposes a single write-only API — no GET, list, or search routes.
- Do not share the spreadsheet link publicly; only share the form URL.

## Updating an existing entry

This form always **appends** a new row. If someone needs to update their info, they can submit again — you can deduplicate by email in the spreadsheet or add update logic later if needed.
