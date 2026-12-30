# Testing and publishing

## Which version am I using?

The command that built the page determines where replies go. A localhost address alone is no guarantee that the data is fictional.

| Command | What happens | Guest data |
| --- | --- | --- |
| `npm run dev` | Starts Vite with live editing | Fictional guests. Submissions are discarded. |
| `npm run build` | Writes the production website to `dist/` | Embeds the real Apps Script URL. Building alone sends no RSVP. |
| `npm run preview` | Serves the existing build in `dist/` | A normal production build reads real guests and can submit real changes. |
| Push to `main` | GitHub Actions builds and publishes the website | The published site uses the real Apps Script endpoint. |

[config.js](../src/config.js) checks `import.meta.env.DEV`. In development it uses `/sample-guests`, served by the `local-rsvp-preview` middleware in [vite.config.js](../vite.config.js). A normal production build selects the Google Apps Script URL automatically. There is no manual switch to flip before publishing.

## Try a change without touching the guest list

1. Run `npm run dev` from the project folder. Open the Local URL printed in the terminal. The port can change if another server is running.
2. On the RSVP tab, type **Alex**, then press space. Choose **Alex Rivera**. The form should include **Sam Rivera** in the same party.
3. Choose yes and a meal for one person and no for the other. You can submit in development. Refreshing restores the sample data.
4. Check the desktop menu and the mobile menu. For Travel changes, check the booking codes, hotel links and expandable details. Hotel links still lead to real hotel websites.
5. Stop the server with Ctrl+C. To try another household, edit the fictional records in `vite.config.js`. Keep real guest data out of the mock.

If you see real names, stop before submitting. Check the terminal command and browser address. If needed, inspect the browser’s Network tab for a request to `/sample-guests`.

## Before publishing

- Review [the RSVP limitations](rsvp-system.md#what-to-check-before-invitations), meal options, wedding details and form switches.
- Run `git status --short` and `git diff --check`. Review new files as well as tracked edits. This repository tracks some dependencies, so check for incidental changes under `node_modules/`.
- Run `npm run build`. Check the generated JavaScript in `dist/assets/` for the configured Apps Script URL. It should contain neither `/sample-guests` nor the fictional Rivera names. There is no automated test command in [package.json](../package.json).
- Check that `dist/rsvp/index.html` and the other [page entries](overview.md#invitation-links) were generated. After deployment, open both `/rsvp` and `/rsvp/` directly and refresh without submitting a response.
- Keep the work local until publishing is intentional. A local build does not publish anything.

## What happens when you publish?

A push to `main` starts the [deployment workflow](../.github/workflows/deploy.yml). It installs dependencies, builds the site and publishes `dist/` to the `gh-pages` branch. Check the run in GitHub Actions, then check the public page without submitting a test RSVP. If the site looks stale, compare the latest successful deployment with the intended commit before changing code.

The spreadsheet and Apps Script have separate update paths. See [common updates](maintenance.md) and [updating the backend](rsvp-system.md#updating-the-backend).
