# PYRAMID AG website

A responsive, static company website built with HTML, CSS and vanilla JavaScript. It can be deployed directly to Vercel without a build step.

## Before publishing
1. Add your actual logo file to this folder and name it exactly `logo1.png`.
2. If your logo is JPG, WEBP or SVG, either convert it to PNG or update both `src="logo1.png"` references in `index.html` to the correct filename.
3. Review the company description and solution descriptions to ensure they accurately describe the services you currently provide.
4. Replace the sample stock photography URLs in `styles.css` with your own licensed company/greenhouse photographs when available.

## Run locally
Open `index.html` in a browser. For a local development server, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy to Vercel
### Option A — Vercel website
1. Create a GitHub account if you do not already have one.
2. Create a new GitHub repository, for example `pyramid-ag-website`.
3. Upload all files in this folder, including `logo1.png`.
4. Sign in to https://vercel.com using GitHub.
5. Select **Add New → Project**, then import `pyramid-ag-website`.
6. For Framework Preset choose **Other**. Leave Build Command and Output Directory empty; this is a static site.
7. Click **Deploy**. Vercel will provide a live `.vercel.app` address.

### Option B — Vercel CLI
Install Node.js, then run:

```bash
npm install -g vercel
cd pyramid-ag-website
vercel
```

Follow the prompts. To publish production after testing:

```bash
vercel --prod
```

## Contact details used
- Address: Plot #118, Industrial Estate, Phase-II, Multan, Pakistan
- Phone: +92 339 991 0111
- WhatsApp: https://wa.me/923399910111

## Notes
- No backend or database is required for this static site.
- The WhatsApp and telephone links are functional.
- Contact form is intentionally not included because no company email address or form-processing service was provided.
- Stock images and Google Fonts require an internet connection.
