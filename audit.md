# Neighbourly Audit

## Before-change Lighthouse (recorded in original README)

| Category | Previous score |
|---|---:|
| Performance | 86 |
| Accessibility | 56 |
| Best Practices | 77 |
| SEO | 82 |

These are the scores recorded by Maaz in the uploaded project. Confirm the original report used Mobile mode. Original screenshots mentioned in the notes were not included in the ZIP; retain or reattach them from your own audit. The line numbers below refer to the original starter version or the identified uploaded snapshot before the final fixes, not the rewritten final files.

## Findings and fixes

### 1. Case-sensitive event search — Medium
- **Area:** JavaScript logic / DOM and interaction.
- **Location:** Starter `js/app.js`, lines 69–78.
- **What/evidence:** Searching "pottery" returns no results, while "Pottery" finds Intro to Pottery. Original search uses `includes(term)` without normalizing case.
- **Who it affects:** Members searching with lowercase text.
- **Severity reason:** Events can be missed, but the page remains usable.
- **Resolution:** Search and event titles/locations are converted to lowercase. The existing search fix was retained.

### 2. Weather stays in loading state — Medium
- **Area:** Data and async.
- **Location:** Starter `js/app.js`, lines 100–108; `index.html`, line 20.
- **What/evidence:** The initial weather text remains when the HTTP request fails. The original code has no catch and uses an HTTP endpoint. The audit records this as a reported issue.
- **Who it affects:** Anyone opening the website when the weather request fails, particularly when deployed over HTTPS.
- **Severity reason:** Weather is useful but not essential to viewing events.
- **Resolution:** HTTPS, async/await, response status check, timeout, reusable shimmer, success, missing-data and error states with Retry.

### 3. Non-responsive layout — Medium
- **Area:** Layout and responsive design.
- **Location:** Starter `css/style.css`, lines 58–62, 90–98 and 130–139; `index.html`, lines 3–7.
- **What/evidence:** Container width is fixed at 1100px and the form fields at 500px, while the cards use floats and fixed dimensions. The viewport meta tag is missing. Original audit mentions screenshots from mobile emulation.
- **Who it affects:** Phone users and visitors with narrow windows.
- **Severity reason:** Users can have difficulty navigating or completing forms.
- **Resolution:** Viewport meta tag, flexible container, Grid event cards, wrapping navigation/filters and responsive form widths.

### 4. Incorrect spot counts — High
- **Area:** JavaScript logic.
- **Location:** Starter `js/app.js`, lines 38–42.
- **What/evidence:** The condition `if ((ev.spotsLeft = 0))` assigns zero to the event instead of comparing the value. The sample data contains events with nonzero availability.
- **Who it affects:** Members checking available spots.
- **Severity reason:** The core availability information is incorrect.
- **Resolution:** The original comparison was corrected. The final code computes local remaining spots without mutating the event data and displays Full when the count is zero.

### 5. Events not shown in date order — Medium
- **Area:** JavaScript logic.
- **Location:** Starter `js/app.js`, lines 25–29.
- **What/evidence:** MM/DD/YYYY strings are compared character by character; January 2027 dates can precede December 2026 dates.
- **Who it affects:** Members planning which event is next.
- **Severity reason:** Events are visible, but planning becomes confusing.
- **Resolution:** Parse and validate the date components, then compare numerical YYYYMMDD keys.

### 6. Past events still listed — Medium
- **Area:** Data and JavaScript logic.
- **Location:** Starter `js/app.js`, lines 16–20.
- **What/evidence:** No date filtering is performed before rendering. For example, on December 13, 2026, December 5 pottery and December 12 basketball still appear under Upcoming Events.
- **Who it affects:** People trying to select an upcoming event.
- **Severity reason:** Visitors may choose an event that has already happened.
- **Resolution:** Filter out events before today's Toronto date before rendering or populating the dropdown; keep events happening today.

### 7. Fully booked events accept RSVPs — High
- **Area:** JavaScript logic / DOM and interaction.
- **Location:** Starter `js/app.js`, lines 120–130.
- **What/evidence:** The submit handler looks up the event but never checks availability. Winter Potluck has zero spots in the original JSON. The original audit records a successful submission despite this.
- **Who it affects:** Visitors and organisers managing limited places.
- **Severity reason:** The core reservation workflow accepts unavailable events.
- **Resolution:** Disable full event buttons and dropdown options, check availability again in the submit handler, and stop before writing the RSVP if the count is zero.

### 8. Blank names accepted — Medium
- **Area:** DOM and interaction.
- **Location:** Starter `js/app.js`, lines 116–125.
- **What/evidence:** A blank name causes an alert but the handler continues after it because no return is present.
- **Who it affects:** Organisers and visitors submitting incomplete forms.
- **Severity reason:** Incomplete records can be saved.
- **Resolution:** Use the required attribute, trim the name, show a validation message and return before saving an invalid RSVP.

### 9. Invalid email addresses accepted — Medium
- **Area:** Structure and accessibility / DOM and interaction.
- **Location:** Starter `index.html`, line 41; `js/app.js`, lines 112–125.
- **What/evidence:** The email input is type=text and the handler does not validate the format. The original audit records that "abc" was accepted.
- **Who it affects:** Visitors and organisers.
- **Severity reason:** A basic contact field accepts invalid information.
- **Resolution:** Use a labelled required type=email field and check validity. In this local-only demo, email is validated but not stored or transmitted.

### 10. RSVP submission reloads the page — High
- **Area:** DOM and interaction.
- **Location:** Starter `js/app.js`, lines 111–131.
- **What/evidence:** The form's submit listener does not call preventDefault(), so the browser performs normal form navigation and the success message disappears.
- **Who it affects:** Everyone submitting an RSVP.
- **Severity reason:** The main user task does not provide reliable confirmation.
- **Resolution:** Call event.preventDefault() and show a status message without navigating.

### 11. RSVP persistence and data states — High
- **Area:** Data and async / DOM and interaction.
- **Location:** Uploaded snapshot `js/app.js`, lines 11–26 (events request), 180–196 (RSVP save and read); `index.html`, lines 39–48 (hardcoded skeleton).
- **What/evidence:** localStorage.setItem('rsvps', rsvps) stores the array as a string rather than JSON, but renderRecent uses JSON.parse when reading it. This can cause a SyntaxError or lost RSVP records. In addition, event loading displays skeletons but has no try/catch, and the hardcoded skeleton lies outside the events container. The previous audit called the RSVP variable undeclared, but the starter actually declares rsvps globally; the real issue is persistence and inconsistent state, not a missing declaration.
- **Who it affects:** Members refreshing or retrying events and anyone relying on local RSVP history.
- **Severity reason:** User records can be lost and the event interface may remain stuck.
- **Resolution:** Store JSON with JSON.stringify, read and validate it with JSON.parse, use consistent rsvps state, remove the permanent skeleton, add reusable event states, and disable dependent controls while loading or on failure. Corrupt stored data gets a clear error with an explicit reset option.

## Assignment-required accessibility and security checks

These grouped checks address the professor's accessibility and security requirements alongside the existing fixes. They are not additional proposed features.

### 12. Form and navigation not accessible to keyboard/screen-reader users — High
- **Area:** Structure and accessibility.
- **Location:** Starter `index.html`, lines 2, 10–17, 25 and 39–45; `js/app.js`, line 49; `css/style.css`, lines 10–12, 105–109 and 155–163.
- **What/evidence:** Static review shows clickable div navigation and RSVP, placeholders instead of associated labels, missing page language, removed focus outlines and pale text. The original reported Accessibility Lighthouse score is 56. A screen reader and keyboard user may not find or operate the form reliably.
- **Who it affects:** Keyboard users, screen-reader users and people with low vision.
- **Severity reason:** Some visitors cannot complete the website's main task.
- **Resolution:** Landmarks, one main heading, appropriately nested section headings, labelled fields, meaningful links and buttons, visible focus outlines, stronger contrast and live status messages.
- **Verification:** Manual keyboard and screen-reader testing is still required in a browser.

### 13. Unsafe dynamic HTML and client-side key handling — High
- **Area:** Security.
- **Location:** Starter `js/app.js`, lines 4–6, 43–51, 128–140.
- **What/evidence:** Source inspection shows an example newsletter key being logged and user-entered names concatenated into innerHTML in the confirmation and recently saved entries. This can interpret user-provided markup as HTML. The provided key is explicitly a demo value, not a verified live secret.
- **Who it affects:** Visitors whose input or local data is rendered on the website.
- **Severity reason:** Unsafe HTML rendering can allow script injection; client-side code should not contain real secrets.
- **Resolution:** Remove the unused demo key and logging, and render dynamic values using DOM creation and textContent. Static, constant-only skeleton markup is retained. The local RSVP feature does not retain email or message content.
- **Verification:** Automated test checks text-like markup remains text. Real-browser security testing is still required.

## Findings coverage

This audit covers structure and accessibility, responsive layout, JavaScript logic, DOM and interaction, data and async, and security. The final code addresses all listed findings, including the existing medium-severity items directly related to the required functionality.

## Verification status

- JavaScript syntax check: passed.
- Automated app logic tests: 8 passed, 0 failed.
- Manual browser, mobile, screen-reader and final Lighthouse testing: pending.
- Actual GitHub issue closing, deployment and final tag: pending in the existing repository.

See TESTING.md and SUBMISSION.md for reproducible final checks. Do not claim manual tests or Lighthouse scores until they have actually been measured.
