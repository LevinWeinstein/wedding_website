# Working on Katie & Levin’s website

- Keep work local until the user explicitly authorizes a commit, push or deployment. A push to `main` triggers GitHub Pages. Preserve unrelated edits and check `git status --short` before and after work.
- Use `npm run dev` for interactive testing. Keep the development mock separate from production. Never submit test responses to the real guest sheet without explicit authorization. Keep guest records out of the repository, screenshots and logs.
- Follow [the site map](architecture/overview.md) and [maintenance guide](architecture/maintenance.md). Preserve the existing typography and responsive layout. Reuse the shared guest search and hotel instructions.
- Check [RSVP behavior](architecture/rsvp-system.md) before changing forms or Apps Script. The local script is a reference copy. Publishing the website does not deploy it.
- Follow [the verification guide](architecture/development.md) for the affected features. Avoid unrelated changes to tracked dependencies and generated files. Update the relevant architecture notes when behavior changes. Keep the README short.
