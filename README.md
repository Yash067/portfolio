# Portfolio — Yash Harne

Personal QA & Automation portfolio built with static HTML, CSS, Vanilla JavaScript, and a Cloudflare Pages Function backend (`/api/submit`) that saves **Contact** and **QA Community** form submissions directly to **Google Sheets**.

## Project Structure

- `index.html`, `blogs.html`, `qa-community.html`, `explorations.html`, `contact.html` — Static site pages
- `script.js`, `styles.css`, `theme-init.js` — Client-side interactivity, theme persistence, and `/api/submit` integration
- `functions/api/submit.js` — Cloudflare Pages Function handling `POST /api/submit` validation and forwarding to Google Sheets
- `google-apps-script/Code.gs` — Google Apps Script Web App webhook that writes submissions into `Contact` and `QA Community` tabs

---

## Google Sheets Integration Setup (Cloudflare Pages)

### 1. Create the Google Sheet & Apps Script

1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet (e.g., `Portfolio Submissions`).
2. Inside the spreadsheet, click **Extensions → Apps Script**.
3. Replace the default editor contents with the code from [`google-apps-script/Code.gs`](google-apps-script/Code.gs) and click **Save**.
4. *(Optional)* To add a shared secret so only your Cloudflare backend can write to the webhook:
   - In Apps Script, go to **Project Settings → Script properties → Add script property**.
   - Property: `GOOGLE_SCRIPT_SECRET`
   - Value: any long random string.

### 2. Deploy as a Google Apps Script Web App

1. In Apps Script, click **Deploy → New deployment**.
2. Click the gear icon next to *Select type* and choose **Web app**.
3. Configure:
   - **Description:** `Portfolio Forms Webhook`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone` *(required so Cloudflare Pages Functions can `POST` to it)*
4. Click **Deploy**, authorize the requested spreadsheet permissions, and copy the **Web app URL** (it ends with `/exec`).

### 3. Configure Cloudflare Pages Environment Variables

1. Open the **Cloudflare Dashboard → Workers & Pages → your portfolio project**.
2. Go to **Settings → Variables and Secrets** (or **Environment variables**).
3. Add the following variable for **Production** (and **Preview** if you test preview branches):
   - **Variable name:** `GOOGLE_SCRIPT_URL`
   - **Value:** your Apps Script Web app URL (`https://script.google.com/macros/s/.../exec`)
   - *(Optional, if set in Step 1)* **Variable name:** `GOOGLE_SCRIPT_SECRET` with the matching secret string (store as **Secret**).
4. **Push your changes** (or trigger **Retry deployment** in Cloudflare Pages) so the new `functions/api/submit.js` endpoint and updated variables are active.

> **Cloudflare Pages Free Plan Notes:**
> - **Zero paid features required:** `functions/api/submit.js` uses only standard Web APIs (no npm packages, KV, D1, or paid Workers plan) and sits under `/api/submit`, so normal page views remain unlimited static requests and only form submissions invoke a Pages Function (free tier: 100,000 requests/day, 10 ms CPU time; network wait on Google Sheets does not count toward CPU time).
> - **Deployment method:** Ensure your Cloudflare Pages project deploys from **Git** (or `npx wrangler pages deploy .`) with **Build output directory** set to `/` (or empty/root) so Cloudflare automatically bundles the `functions/` directory. Manual drag-and-drop zip uploads in the dashboard do not deploy `functions/`.

---

## Sheet Tabs & Columns Created Automatically

On the first submission for each form, `Code.gs` automatically creates the tab and bolds/freezes row 1:

- **`Contact` tab:** `Timestamp`, `Name`, `Email`, `Company / Team`, `Inquiry Topic`, `Message`, `Source`
- **`QA Community` tab:** `Timestamp`, `Title`, `Author Name`, `Company`, `Share As`, `Topic Category`, `Read Time`, `Summary & Key Takeaway`, `Consent Confirmed`, `Status` *(defaults to `Pending Review`)*, `Source`

---

## Local Testing with Wrangler (Optional)

If you want to test `/api/submit` locally before deploying:

1. Create a `.dev.vars` file in the project root (already ignored via `.gitignore`):
   ```ini
   GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
2. Start the local Cloudflare Pages dev server:
   ```bash
   npx wrangler pages dev .
   ```
3. Open the local URL printed by Wrangler and submit either form on `contact.html` or `qa-community.html`.
