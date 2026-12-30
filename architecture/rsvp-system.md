# How RSVPs work

## From opening the site to submitting a reply

1. [App.jsx](../src/App.jsx) requests guest data when the app loads, even if all form switches are off. The three forms share that list. [Vite selects the endpoint](development.md) based on the build.
2. [Guest search](../src/guestSearch.js) waits for a complete first word followed by a space. Typing `Alex` alone shows nothing. Add a space to see guests named Alex, then type `R` to narrow the list. Capitalization and repeated spaces are ignored. Typing `Al ` will not match Alex. A multiword first name starts matching after its first word.
3. [RSVP](../src/components/RsvpForm.jsx) groups guests by exact `GroupID`. Each person can accept or decline. Accepting reveals a required meal choice and optional contact and notes fields. [Regrets](../src/components/RegretsBanner.jsx) lets guests choose who is declining. [Keep in Touch](../src/components/KeepInTouch.jsx) updates one person’s contact details.
4. Each form posts an array of responses. In development, the server discards them. In production, Apps Script handles the request.

## Spreadsheet fields

The [reference script](references/google-apps-script.js) uses the active sheet of its bound spreadsheet and reads the first row as column names. The deployed version can differ. Verify it in **Extensions → Apps Script** before relying on these details.

| Sheet header | How it is used |
| --- | --- |
| `Name` | Full name. The script matches `name` without regard to case and updates every matching row. |
| `GroupID` | Household identifier used by the browser. Keep this header even for individual invitations. A blank cell represents a solo guest. A missing header can group unrelated guests together. |
| `Attending` | `attending` stores `yes` or `no`. |
| `Meal` | `meal` stores the selected option’s value. Quick declines send `N/A`. |
| `Notes` | `notes` stores dietary requests or the quick-decline message. |
| `Email`, `Phone`, `Address` | Contact fields use lowercase keys. Keep in Touch includes the mailing address. |

## What to check before invitations

- **Privacy.** The reference script returns all rows and columns to the browser, including contact details. The search threshold only limits what appears on screen. Name matching alone does not verify identity. For private lookup, the server would need to verify access to a party and return only the fields that party needs.
- **Confirmation.** The forms use `no-cors`, so the browser cannot read the server’s reply. A thank-you screen cannot prove that the sheet changed. The reference script also returns success when no row matches. Check the sheet directly when investigating a missing reply.
- **Changed answers.** The reference script skips blank values. Clearing a field may leave the old answer in place. For meal counts, filter for `Attending` equal to `yes` first. Check for duplicate names and stale details when people change replies.

## Updating the backend

Editing the reference file or publishing the website does not update Google Apps Script. For an authorized backend release, review the deployed code against the reference, test with a separate sheet of fictional data, then update the existing web app deployment to a new version. If its URL changes, replace only the production URL in `SCRIPT_URL` and preserve the development branch. Verify the target spreadsheet and tab before accepting real replies.
