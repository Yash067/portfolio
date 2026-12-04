# Portfolio — Yash Harne

Personal QA & Automation portfolio built with static HTML, CSS, Vanilla JavaScript, and Cloudflare Pages Functions (`/api/submit` and `/api/community`) connected to **Google Sheets**.

## Project Structure

- `index.html`, `blogs.html`, `qa-community.html`, `explorations.html`, `contact.html` — Static site pages
- `script.js`, `styles.css`, `theme-init.js` — Client-side interactivity, theme persistence, form submissions, and live QA Community rendering
- `functions/_shared/apps-script.js` — Shared Cloudflare Pages helper for Apps Script config and `302` redirect handling
- `functions/api/submit.js` — Cloudflare Pages Function handling `POST /api/submit` validation and forwarding to Google Sheets
- `functions/api/community.js` — Cloudflare Pages Function handling `GET /api/community` to load `Live` community posts
- `google-apps-script/Code.gs` — Google Apps Script Web App (`doPost` + `doGet`) managing `Contact` and `QA Community` tabs

---

## Google Sheets Integration Setup (Cloudflare Pages)

### 1. Create the Google Sheet & Apps Script

1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet (e.g., `Portfolio Submissions`).
2. Inside the spreadsheet, click **Extensions → Apps Script**.
3. Replace the default editor contents with [`google-apps-script/Code.gs`](google-apps-script/Code.gs) and click **Save**.
4. *(Optional)* To add a shared secret so only your Cloudflare backend can read/write the webhook:
   - In Apps Script, go to **Project Settings → Script properties → Add script property**.
   - Property: `GOOGLE_SCRIPT_SECRET`
   - Value: any long random string.

### 2. Deploy as a Google Apps Script Web App

1. In Apps Script, click **Deploy → New deployment** (if updating an existing deployment after editing `Code.gs`, use **Deploy → Manage deployments → Edit → Version: New version**).
2. Select type **Web app**:
   - **Description:** `Portfolio Forms & Community Webhook`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone` *(required so Cloudflare Pages Functions can call it)*
3. Click **Deploy**, authorize the requested spreadsheet permissions, and copy the **Web app URL** (it ends with `/exec`).

### 3. Configure Cloudflare Pages Environment Variables

1. Open the **Cloudflare Dashboard → Workers & Pages → your portfolio project**.
2. Go to **Settings → Variables and Secrets** (or **Environment variables**).
3. Add the following variable for **Production** (and **Preview** if you test preview branches):
   - **Variable name:** `GOOGLE_SCRIPT_URL`
   - **Value:** your Apps Script Web app URL (`https://script.google.com/macros/s/.../exec`)
   - *(Optional, if set in Step 1)* **Variable name:** `GOOGLE_SCRIPT_SECRET` with the matching secret string (store as **Secret**).
4. **Push your changes** (or trigger **Retry deployment** in Cloudflare Pages) so `functions/api/submit.js`, `functions/api/community.js`, and your environment variables are active.

> **Cloudflare Pages Free Plan Notes:**
> - **Zero paid features required:** Functions use only standard Web APIs (no npm packages, KV, D1, or paid Workers plan). Normal page views remain unlimited static requests; only `/api/submit` and `/api/community` invoke a Pages Function (free tier: 100,000 requests/day, 10 ms CPU time; network wait on Google Sheets does not count toward CPU time).
> - **Deployment method:** Deploy from **Git** (or `npx wrangler pages deploy .`) with **Build output directory** set to `/` (or empty/root) so Cloudflare automatically bundles `functions/`. Manual dashboard drag-and-drop zip uploads skip `functions/`.

---

## Publishing, Archiving & Deleting QA Community Blogs

On the first run (`doGet` or `doPost`), `Code.gs` creates the tabs, freezes/bolds row 1, and seeds the **`QA Community`** tab with the 6 default QA Experiences plus 4 sample Community Blogs & Shared Experiences marked **`Published`** (you can also run `resetAndSeedSheets` in the Apps Script editor to clear `Contact` and `QA Community` rows, apply the `Status` dropdown, and re-seed default posts as `Published`). If Google Sheets is not yet connected, `qa-community.html` automatically displays those 10 default posts as static fallback cards with 4-per-page pagination.

- **`Contact` tab:** `Timestamp`, `Name`, `Email`, `Company / Team`, `Inquiry Topic`, `Message`, `Source`
- **`QA Community` tab:** `Timestamp`, `Title`, `Author Name`, `Company`, `Share As`, `Topic Category`, `Read Time`, `Summary & Key Takeaway`, `Consent Confirmed`, `Status`, `Source`, `Email` *(kept private in the sheet; not displayed publicly)*

In the **`QA Community`** tab, the **`Status`** column provides a dropdown with three states:

- **`Pending review`** *(default for new form submissions)* — Saved for review; hidden from `qa-community.html`.
- **`Published`** — Shown on the **Shared Community Blogs & Experiences** wall on `qa-community.html`.
- **`Archive`** — Hidden from `qa-community.html` while keeping the row in your Sheet. Changing an `Archive` row back to **`Published`** immediately restores it on the live page on refresh.
- **Delete:** Delete the row from the Google Sheet to remove it permanently.

> **Form Input Behavior (`qa-community.html`):** All fields on the QA Community submission form are optional (at least one text field such as title, name, company, or summary must be filled so totally blank submissions aren't sent). **Share As** offers `QA Experience` (600-char summary limit) and `Community Blog` (2,000-char summary limit).

---

## Local Testing with Wrangler (Optional)

1. Create a `.dev.vars` file in the project root (ignored via `.gitignore`):
   ```ini
   GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
2. Start the local Cloudflare Pages dev server:
   ```bash
   npx wrangler pages dev .
   ```
3. Open the local URL printed by Wrangler and test `contact.html` and `qa-community.html`.
