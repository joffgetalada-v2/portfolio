# Scripts

Run these from the project folder. Commands are for PowerShell.

## Speed history: `crux-history.mjs`

Google's Chrome UX Report (CrUX) keeps real monthly speed data for sites with enough Chrome traffic. This script pulls
it for one site and saves a CSV and a chart in `data/crux/`.

Set up once:

1. Go to https://console.cloud.google.com and create a project. No card is needed: without billing, BigQuery runs in
   its free "sandbox".
2. Open BigQuery in that project once, so it is switched on.
3. Install the Google Cloud CLI: https://cloud.google.com/sdk/docs/install
4. Sign in and choose the project:

   ```powershell
   gcloud auth application-default login
   gcloud config set project YOUR_PROJECT_ID
   ```

Run it:

```powershell
node scripts/crux-history.mjs --origin https://www.timex.com --from 2023-01 --to 2023-12
```

- It does a dry run first and prints how many bytes the query will scan. It stops if that would go past the free 1 TiB
  a month.
- The origin must match exactly. If there is no data, try with or without `www`.
- Missing months stay missing. Nothing is estimated.

Sites to try: timex.com, malbon.com, atomicgolf.com, gameology.com.au, dashcamsrus.com.au. Use the months you worked on
each one.

### Using the numbers

CrUX measures the whole site, not only your changes. Word it like this:

> In the months after my speed release, the store's field LCP on phones went from X s to Y s (Chrome UX Report).

For Timex and Guess, say it was team work. Put results in `src/content/case-studies.ts`, with the source and dates.

## Today's scores: `psi-snapshot.mjs`

Adds today's PageSpeed results to `data/psi/snapshots.csv`.

```powershell
node scripts/psi-snapshot.mjs https://atomicgolf.com https://malbon.com
```

With an API key you get lab and real-user data. Get a free one at
https://developers.google.com/speed/docs/insights/v5/get-started, then set it first:

```powershell
$env:PSI_API_KEY = "your-key"
```

Without a key it runs Lighthouse on your computer, which gives lab data only.

## Agency sheet: `agencies-pdf.mjs`

Prints `/agencies` to `public/Joffrey-Getalada-Agency-Partner.pdf`. Run it after changing the copy or prices, then commit
the PDF. It stops if the sheet is longer than one page.

```powershell
$env:NEXT_PUBLIC_SITE_URL = "https://portfolio-lyart-tau-55.vercel.app"
npm run agencies-pdf
```
