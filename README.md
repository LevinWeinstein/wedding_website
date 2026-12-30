# Katie & Levin’s wedding website

## Preview changes safely

With Node.js and npm installed, open a terminal in this folder. On a fresh checkout, run `npm install` first. Then run `npm run dev` and open the **Local** address it prints. Save a file to see your changes. Press Ctrl+C to stop.

To try an RSVP, type **Alex** followed by a space and select **Alex Rivera**. Alex and Sam are fictional, and the development server discards submissions.

**Use `npm run dev` for testing forms.** A production build served by `npm run preview` uses the real guest list, even on your computer.

## Make an update

| What to change | Where to start |
| --- | --- |
| Wedding details, hotels, links or visible forms | Edit [page content](src/pages/) or [form switches](src/config.js). See the [update guide](architecture/maintenance.md). |
| Colors, spacing or mobile layout | Edit [App.css](src/App.css). See the [site map](architecture/overview.md). |
| Guests, households or meal choices | Follow the [guest list guide](architecture/maintenance.md#manage-guests) and [RSVP notes](architecture/rsvp-system.md). |
| Check a build or publish changes | Read the [testing and publishing guide](architecture/development.md). Pushing to `main` publishes the site automatically. |
