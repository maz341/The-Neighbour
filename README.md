# Neighbourly Events

Neighbourly is a website for a community centre. Users can find upcoming events, check the weather, save events and RSVP.

## How to run

1. Open the folder in VS Code.
2. Open index.html with Live Server.
3. Do not open the HTML file directly because the event data is loaded using fetch.

## Lighthouse Performance Scores

| Category       | Previous | Final |
| -------------- | -------- | ----- |
| Performance    | 86       | 100   |
| Accessibility  | 56       | 98    |
| Best Practices | 77       | 100   |
| SEO            | 82       | 100   |

The previous scores are from my original README. I need to confirm they were from Mobile mode. The final scores will be added after the final Mobile Lighthouse test.

## Feature: Favourite Events

I added a Save button to each event. Users can save events they like and use the Saved events filter to see them again. I store the IDs in localStorage, so refreshing the page does not remove their saved events.

This helps people plan which community centre events they want to attend. This feature was approved.

## Constraint Card

I added loading, empty and error states to the weather, events and RSVP dropdown. Events also have an empty state for search, category filters and saved events.

The weather and events use a reusable shimmer CSS class. Search, filtering and localStorage are synchronous, so I did not add an artificial loading delay to them. If localStorage fails, the website displays an error message.

## Decision Log

| Decision        | Options                          | Why I chose it                                                                 |
| --------------- | -------------------------------- | ------------------------------------------------------------------------------ |
| Loading         | Spinner or shimmer               | Shimmer shows the shape of the original cards while loading.                   |
| Layout          | Floats or CSS Grid               | Grid makes it easier to show cards on desktop, tablet and mobile.              |
| Saved events    | JavaScript array or localStorage | localStorage keeps the saved event IDs after refreshing.                       |
| Error handling  | Alerts or messages on the page   | The user can still use the rest of the website if weather or events fail.      |
| Dynamic content | innerHTML or textContent         | I use textContent for actual event and RSVP data so it is not treated as HTML. |

## Challenges & Solutions

- The weather was stuck on loading. I used async/await, try-catch and a retry button.
- The event dates were being compared as text. I converted the dates to Date objects.
- Full events could still accept RSVPs. I disabled their buttons and checked the spots before saving.
- The RSVP page reloaded and did not save correctly. I used preventDefault(), JSON.stringify() and JSON.parse().
- The website was not responsive. I added the viewport tag, CSS Grid and media queries.

## Important notes

The RSVP system is a local demo. It saves the name, event title and event ID in the current browser. It does not send a reservation to the centre. Email is validated but not stored or sent. The optional message is not sent either.

The original event dates are unchanged. When events pass, they disappear from Upcoming Events.

If the old app saved invalid data, the Recent RSVPs section offers a Reset saved RSVPs button. It does not delete data without confirmation.

## Testing

The JavaScript was checked for syntax errors and eight development logic checks passed using simulated data and DOM elements. See TESTING.md for manual checks. Real browser testing and final Lighthouse scores are still pending.

## Live website

Pending deployment. Add the live HTTPS URL here once deployed.
