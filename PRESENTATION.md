# Six-Minute Presentation Practice

## 0:00–0:40 — Introduction

"Neighbourly is a community events website. The original site had problems with mobile usability, fetching data, incorrect spot counts and RSVPs. I audited the site, fixed the issues and added a feature that helps members plan their events."

## 0:40–2:10 — Worst problem: RSVP/spot count

Show before: the original comparison used `ev.spotsLeft = 0`, which changed the existing data, and the form submitted normally without preventing the page reload.

Show after: explain the strict comparison and the availability check before saving. Show that a successful RSVP is saved in localStorage using JSON.stringify, survives refreshing and updates the local spots count. A fully booked event cannot be selected or submitted.

Be clear that it is a local demonstration, not a production reservation system.

## 2:10–3:25 — Constraint card

Use DevTools to throttle or block the events request, then refresh. Show skeleton cards, error and Retry. Unblock the request to show success. Search for a nonexistent event to show the empty state. Explain why the filters are disabled until data is available, and why synchronous local operations do not need fake waiting.

## 3:25–4:30 — Feature: Favourite Events

Save an upcoming event, open Saved events, refresh and verify it is still saved. Explain that it helps a member remember events without making an account. Show the empty state after removing the last saved event.

## 4:30–5:10 — Decision and results

Explain why you chose CSS Grid instead of fixed-width, floated cards. Resize the window to mobile. Show your actual before and after Lighthouse scores once measured.

## 5:10–6:00 — Live change and closing

Suggested practice changes:
- Change the number of skeleton cards by modifying the loop in eventsLoading().
- Change a shimmer duration or skeleton width in CSS.
- Change an empty-state message or extend a search to match category.

Explain where the code lives and why you made the change.

## Questions to practise

- What is a Promise, and why use async/await?
- Why does fetch not reject on an HTTP 404?
- Why use JSON.stringify and JSON.parse for localStorage?
- Why is textContent safer than inserting user data into innerHTML?
- What is the difference between a loading, empty and error state?
- Why are search and category filters synchronous?
- How is a full event prevented from being booked?
- Why is localStorage insufficient for real shared bookings?
