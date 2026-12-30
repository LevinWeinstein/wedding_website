# Common updates

## Change what guests see

Open the matching file in [src/pages/](../src/pages/). The shared header and countdown live in [App.jsx](../src/App.jsx). Save and check the [development preview](development.md) on a phone-sized screen and a desktop.

- **Wedding details.** The header has separate desktop and mobile date lines. The Wedding Day section has its own date, time and address. If the ceremony moves, also update `weddingDate` in the countdown. Its timestamp includes the California UTC offset for the event date.
- **Hotels.** Search for the hotel name. Each `BookingSteps` call supplies the code and rate name. Change the code there once to update both appearances. The shared component controls the steps for both hotels. Acqua’s `hasReservationsMenu` option adds the alternative menu wording. Each hotel has separate links, phone numbers and reservation terms. Confirm changes with that hotel.
- **Registry.** Replace the placeholder in [Registry.jsx](../src/pages/Registry.jsx).
- **Photos.** The gallery uses numbered files under [public/images/gallery/](../public/images/gallery/). Check the starting number and count in `galleryPhotos` when adding files.

## Show or hide a form

Edit the three independent switches in [config.js](../src/config.js). Use lowercase `true` to show a feature and `false` to hide it.

| Switch | What guests see |
| --- | --- |
| `SHOW_RSVP` | An RSVP tab and homepage button. The form accepts both yes and no for each person. |
| `SHOW_REGRETS` | A separate decline-only shortcut on the homepage. |
| `SHOW_KEEP_IN_TOUCH` | A separate form for email, phone and mailing address. |

For invitations, turn on RSVP and turn off the other two. For the earlier save-the-date layout, turn off RSVP and turn on the other two. These switches only change visibility. They do not select the data source or stop the guest list request.

## Manage guests

Use the Google Sheet connected to Apps Script. Look for **RSVP App Backend** and verify the connected sheet before editing. Changes affect real guests without a website release.

1. Give each person a separate row with a unique full `Name`. Check for duplicate names before collecting responses.
2. Give everyone who should respond together the same `GroupID`. Use a different ID for each party. Keep the format consistent, including whether the value is a number or text.
3. Leave `Attending` blank until the guest responds. A blank response is different from a decline.
4. If a guest cannot find their name, check the spelling and word order in the sheet. Ask them to refresh and type the first word of their listed name followed by a space.

Keep the header row intact. See [RSVP fields and limitations](rsvp-system.md) before renaming a column or changing the spreadsheet.

## Change meals or collect a new answer

Edit the meal options in [RsvpForm.jsx](../src/components/RsvpForm.jsx). Guests see the label, while the sheet receives the option’s `value`. Changing the label alone can make old and new responses hard to distinguish. Confirm the menu before opening RSVPs.

For a new question, add a sheet header, initialize the field in `initialResponses`, connect the input to `updateResponse`, and teach Apps Script to save the matching field. Check how blank answers and later edits should work. Test with fictional guests before updating the separate Apps Script deployment.
