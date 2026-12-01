# SPY Buy Tracker

A browser-based tracker for SPY buy lots, portfolio value, and estimated returns in USD and ILS. Data is saved in the current browser and can optionally sync between devices through Firebase.

## Portfolio features and backups

- Buy lots support optional lot fees in USD or ILS. Fees increase the lot's adjusted invested basis and are included in the ILS cost basis at the lot's purchase FX rate.
- Dividend entries retain the existing net-amount field and support optional withholding in USD. The dividend table shows net, withholding, and derived gross amounts. Withholding is treated as an estimated ILS tax credit.
- The tax estimate remains an estimate: it does not include CPI, fees beyond recorded lot fees, or personal tax advice.

- Buy lots and dividends can be corrected in modal edit dialogs. Edits save immediately, require positive values and valid dates, and are synchronized with local storage and Firebase. Future dates are not allowed. Deletes require confirmation and offer undo.
- The portfolio planner estimates a required monthly contribution and an expected goal date using a configurable monthly contribution, target, target date, 11% default total annual return, and 1.05% dividend yield. All dividends are assumed reinvested, contributions occur at the beginning of each month, and projections are capped at 50 years. USD/ILS displays are available independently of the existing goal ring.

- Export or import a timestamped JSON backup of buy lots, market values, and logged dividends. Imports are validated and can replace or merge with current entries.
- An optional USD / ILS rate is saved with each new buy. Older lots without a purchase rate use the current rate for ILS calculations.
- The estimated Israeli capital-gains tax applies 25% to gains remaining after the purchase-to-current USD / ILS adjustment. This is only an estimate: it does not fetch CPI data, account for fees or other tax rules, or replace professional tax advice.
- Log dividend amounts as received. For reinvested payouts, enter the fractional shares purchased; those shares increase holdings while the payout is excluded from cash dividends and out-of-pocket invested capital. Existing dividend entries without a `shares` field remain valid.
- A chart shows cumulative average cost, individual purchase prices, and the current SPY price.
- Insights summarize break-even, returns, dividend timing, and monthly buying activity. An optional portfolio-value goal is stored with tracker settings and included in the existing Firestore sync; no goal is set by default. Version-1 JSON backups remain unchanged and do not include the goal.

The original `fieldnotes.spy-tracker.v1` browser-storage key remains in use for buys and market settings. Dividends are stored separately under `fieldnotes.spy-tracker.dividends.v1`.

- Sign in with Google to sync the existing buy lots, dividends, and settings to one owner-only Firestore document. Local storage remains the working copy and supports offline use. The first sign-in uploads local data if the cloud is empty; if both sides have tracker entries, choose cloud, device, or merge.
- A separate `fieldnotes.spy-tracker.sync-owner.v1` key records only the last synced account ID; it prevents accidentally uploading one account's local portfolio to a different Google account.

## Enable cross-device sync

1. Open [Firebase Console](https://console.firebase.google.com/) and create a project.
2. In **Build → Authentication → Sign-in method**, enable **Google** and choose a support email.
3. In **Build → Firestore Database**, create a database.
4. Open **Firestore Database → Rules**, replace the rules with the contents of [`firestore.rules`](./firestore.rules), and publish them. These rules restrict reads and writes to the authenticated owner of each `/users/{uid}/...` path.
5. In **Authentication → Settings → Authorized domains**, add your deployed site host (for GitHub Pages this is usually `<account>.github.io`; also add a custom domain if you use one). For local development, add `localhost` and/or `127.0.0.1`, matching the host in the URL you use.
6. In **Project settings → General → Your apps**, register a Web app if needed and copy its Firebase web config. Paste the `apiKey`, `authDomain`, `projectId`, and `appId` values into [`firebase-config.js`](./firebase-config.js), replacing the empty strings. This web config is public client configuration, not an admin key; never put service-account credentials in the site.
7. Deploy the site, then use **Sign in with Google** on both devices with the same account. If both devices already contain tracker entries, choose how to resolve them on first sync.

The app loads Firebase Web SDK **10.12.5** from the official Firebase CDN. Signing out or being offline does not disable local tracking. Changes are saved to local storage immediately and queued for cloud sync when connected. Export/Import JSON remains available as a manual backup.

The app also registers a same-origin service worker. After one successful visit, it caches the app shell and latest SPY quote JSON for offline use. Buy/dividend edits and planner calculations continue locally while offline and are queued for Firebase sync when connectivity returns. Live quotes and Firebase sign-in require a network connection. New app versions show an in-app Reload now prompt instead of updating unexpectedly.

## Run locally

Requires Python 3. From this folder, run:

```powershell
python server.py
```

Open <http://127.0.0.1:8000/>. Press `Ctrl+C` in the terminal to stop the server.

The local server provides automatic SPY and USD / ILS quotes. Quotes require an internet connection and may occasionally be unavailable.

## Publish on GitHub Pages

1. Create a GitHub repository and upload/push these project files to its `main` branch.
2. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` deploys the site after pushes to `main`. You can also start it from the repository's **Actions** tab.
4. Once the workflow completes, open the Pages URL shown in **Settings → Pages**.

GitHub Pages hosts the tracker as a static site; it cannot run the Python quote server. The page fetches the live SPY quote from Yahoo while open and also uses the workflow-generated `spy-price.json` as a fallback. The static fallback is republished about every 15 minutes, and the page refreshes market quotes every 5 minutes or when you use the refresh button. USD / ILS is fetched online from ExchangeRate-API when the page loads; rates are updated daily. Buys and entered values remain in that browser's local storage, with optional Firebase sync when configured.