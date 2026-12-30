# How the website fits together

The wedding site is a React app built with Vite. GitHub Pages serves the website. A separate Google Apps Script web app handles guest data in Google Sheets.

## Where things live

| File | What it controls |
| --- | --- |
| [src/App.jsx](../src/App.jsx) | Header, countdown, navigation, homepage, story, gallery, Travel and Registry. The `activeTab` state selects the visible section. |
| [src/App.css](../src/App.css) | Shared colors and fonts in `:root`, page layout, form styles and mobile rules. The main mobile breakpoint is 768px. |
| [public/images/](../public/images/) | Photos and decorative artwork. The desktop background includes artwork around the content. |
| [src/components/](../src/components/) | Full RSVP, quick decline and contact forms. |
| [src/guestSearch.js](../src/guestSearch.js) | The name matching rule all three forms use. |
| [vite.config.js](../vite.config.js) | Vite setup and fictional guests for local testing. |
| [Deployment workflow](../.github/workflows/deploy.yml) | Builds the site from `main` and publishes the contents of `dist/` to `gh-pages`. |

## Which changes go live together?

Website copy, styles and form code ship together through GitHub Pages. Guest list edits take effect in the connected spreadsheet immediately. Guests who already have the page open may need to refresh. Apps Script has its own deployment process.

See [common updates](maintenance.md), [how responses reach the sheet](rsvp-system.md) and [testing and publishing](development.md).
