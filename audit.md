# Audits

## Issue 1 — Search

**Description (The What)**

Searching for "pottery" returns no results while "Pottery" finds “Intro to Pottery”.

**Severity:** MEDIUM (the feature works, but most people searching will see no results)

**Location:** `js/app.js`, line 73, the search input listener

**Evidence:** Screenshot of both searches; no Console errors

**Who it affects:** anyone who types in lowercase, which is most people on phones

**Root Cause:** `includes()` compares case-sensitively; the text isn't converted with `toLowerCase()` first.

---

<br>

## Issue 2 — Loading Weather

**Description (The What)**

The page can stay on “Loading weather…” without showing a temperature.

**Severity:** MEDIUM

**Location:** `js/app.js`, lines 100–108, the loadWeather function

**Evidence:** Screenshot of the issue attached

**Who it affects:** anyone who opens the app and wants to see the weather

**Root Cause:** The page only updates the weather text when the request succeeds. If the request fails, there is no code to show an error message.

---

<br>

## Issue 3 — Not Responsive

**Description (The What)**

The page is too wide to fit on a phone screen.

**Severity:** MEDIUM

**Location:** `css/style.css`, lines 59 and 134, and `index.html`, lines 3–7

**Evidence:** Screenshot of iphone 16 and pixel 10 attached

**Who it affects:** anyone using a phone or a narrow browser window

**Root Cause:** The main container has a fixed width of 1100 pixels and the form fields are 500 pixels wide. The HTML also lacks a viewport tag to match the page width to the device.

---

<br>

## Issue 4 — Incorrect Spot Counts

**Description (The What)**

Every event shows “0 spots left,” even when places are available.

**Severity:** HIGH

**Location:** `js/app.js`, lines 38–42

**Evidence:** Intro to Pottery starts with 4 spots in `data/events.json`. After `renderEvents()` runs, all eight counts are zero.

**Who it affects:** anyone checking availability

**Root Cause:** `ev.spotsLeft = 0` assigns zero to every event. The condition then evaluates as false, so even full events never show “Full.”

---

<br>

## Issue 5 — Events Not In Order

**Description (The What)**

Upcoming events appear in the wrong date order.

**Severity:** MEDIUM

**Location:** `js/app.js`, lines 25–29

**Evidence:** `sortEvents()` puts January 16, 2027 before January 9, 2027 and both before December 2026.

**Who it affects:** anyone looking for the next event

**Root Cause:** The sort compares date strings in month/day/year format. It compares individual characters before considering the year.

---

<br>

## Issue 6 — Past Events Still Listed

**Description (The What)**

Events that have already happened still appear under Upcoming Events and in the RSVP form.

**Severity:** MEDIUM

**Location:** `js/app.js`, lines 16–20

**Evidence:** As of December 13, 2026, the list still includes Intro to Pottery from December 5 and Pickup Basketball from December 12.

**Who it affects:** anyone choosing an upcoming event

**Root Cause:** `loadEvents()` passes every record to the list and dropdown without checking whether the event date has passed.

---

<br>

## Issue 7 — Full Events Accept RSVPs

**Description (The What)**

The form confirms an RSVP even when the event has no places left.

**Severity:** HIGH

**Location:** `js/app.js`, lines 120–130

**Evidence:** Winter Potluck has zero spots in `data/events.json`. Submitting it still added an RSVP to the array and produced a thank-you message.

**Who it affects:** anyone trying to reserve a place at a full event

**Root Cause:** The submit handler finds the event by ID and adds the RSVP without checking availability.

---

<br>

## Issue 8 — Blank Names Accepted

**Description (The What)**

The form asks for a name but continues with the RSVP after the alert.

**Severity:** MEDIUM

**Location:** `js/app.js`, lines 116–125

**Evidence:** Submitting an empty name triggered the alert and then produced “Thanks , see you there!”

**Who it affects:** anyone who leaves the name field empty

**Root Cause:** The alert closes without a `return` to stop the submit handler.

---

<br>

## Issue 9 — Invalid Email Accepted

**Description (The What)**

The RSVP form accepts text that is not an email address.

**Severity:** MEDIUM

**Location:** `index.html`, line 41

**Evidence:** Submitting “abc” as the email added that value to the RSVP array.

**Who it affects:** organizers who need to contact attendees

**Root Cause:** The field uses `type="text"`, and the submit handler copies the value without checking its format.

---

<br>

## Issue 10 — RSVP Form Reloads the Page

**Description (The What)**

Submitting the form reloads the page and clears the confirmation message.

**Severity:** HIGH

**Location:** `js/app.js`, lines 111–131

**Evidence:** The Send RSVP button submits the form in `index.html` lines 39–45. The handler leaves the browser’s default submission enabled, even when it displays an alert.

**Who it affects:** anyone submitting an RSVP

**Root Cause:** The submit listener never calls `e.preventDefault()`, so the browser proceeds with normal form navigation.
<br>

## Issue 11 — RSVP Variable Is Not Declared

**Description (The What)**

Inside the `renderRecent()` method, the variable `rsvps` is used without being declared, which may cause a `ReferenceError` when the function executes.

**Severity:** HIGH

**Location:** `js/app.js`, line 165

**Evidence:** The statement `rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];` assigns a value to `rsvps` without declaring it using `let`, `const`, or `var`.

**Who it affects:** Anyone accessing the recent RSVP functionality.

**Root Cause:** The variable `rsvps` is not declared before assignment. This can cause a `ReferenceError` in strict mode and may result in unexpected global variable creation otherwise.
