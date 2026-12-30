# How the website fits together

The wedding site is a React app built with Vite. GitHub Pages serves the website. A separate Google Apps Script web app handles guest data in Google Sheets.

## Where things live

| File | What it controls |
| --- | --- |
| [src/App.jsx](../src/App.jsx) | Shared header, countdown, route list, navigation and guest data. |
| [src/pages/](../src/pages/) | One component per page. Photos owns the lightbox and Travel owns the booking steps. |
| [src/config.js](../src/config.js) | Form visibility and the development or production endpoint. |
| [src/App.css](../src/App.css) | Shared colors and fonts in `:root`, page layout, form styles and mobile rules. The main mobile breakpoint is 768px. |
| [public/images/](../public/images/) | Photos and decorative artwork. The desktop background includes artwork around the content. |
| [src/components/](../src/components/) | Full RSVP, quick decline and contact forms. |
| [src/guestSearch.js](../src/guestSearch.js) | The name matching rule all three forms use. |
| [vite.config.js](../vite.config.js) | Vite setup and fictional guests for local testing. |
| [Deployment workflow](../.github/workflows/deploy.yml) | Builds the site from `main` and publishes the contents of `dist/` to `gh-pages`. |

## Which changes go live together?

Website copy, styles and form code ship together through GitHub Pages. Guest list edits take effect in the connected spreadsheet immediately. Guests who already have the page open may need to refresh. Apps Script has its own deployment process.

See [common updates](maintenance.md), [how responses reach the sheet](rsvp-system.md) and [testing and publishing](development.md).

## Invitation links

After deployment, use `https://kevinandlatie.lol/rsvp/` for the QR code. Guests can type `kevinandlatie.lol/rsvp` without the final slash. Check both on the live site before printing. Older links such as `/#/rsvp` still work.

[paths.js](../src/paths.js) lists the public paths. During a production build, [vite.config.js](../vite.config.js) copies the finished HTML into each page directory, including `dist/rsvp/index.html`. GitHub Pages can serve the file on a direct visit or refresh. All pages share the same scripts and styles.

[App.jsx](../src/App.jsx) maps paths to pages and drives both menus. Normal link clicks update browser history without reloading guest data. To add a page, define its path, create its component and add it to the route list. Keep printed paths stable. Disabling RSVP hides its links and displays Home at the RSVP address.
