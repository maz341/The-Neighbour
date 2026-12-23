# Final Testing Checklist

## Automated JavaScript tests

Eight logic checks were executed in the development workspace with mocked fetch, localStorage and DOM elements. The test harness is not included in the student project; use the manual checklist below.

Development result: **8 passed, 0 failed**.

The tests run the app in Node with a small simulated DOM and mocked fetch and localStorage. The fixture clock is December 14, 2026, so past and future events, including a fully booked event, can be tested consistently.

Covered:
- Three skeleton cards while events are pending; controls disabled until success.
- Failed event request, retry and empty event array.
- Date sorting, past events and combined search/category.
- Weather success (including 0°C), missing data and invalid data.
- Favourite persistence, filtering and empty state.
- Preventing form reload, full-event rejection, local spot counts and RSVP persistence.
- Invalid inputs, failed storage writes and corrupt storage recovery.
- Text-only rendering of user-provided markup.

JavaScript also passed `node --check js/app.js`.

## Manual checks (to complete in Chrome)

Run the site using Live Server. Open DevTools first.

| Check | How to test | Expected |
|---|---|---|
| Initial loading | Disable cache, throttle network, reload | Weather shimmer and three event skeletons are replaced by results |
| Events error/retry | Block `*/data/events.json` with Network request blocking, reload, unblock and press Retry | Error panel, disabled filters and dropdown, then recovered events |
| Weather error/retry | Block `*api.open-meteo.com*`, reload, unblock and press Retry | Weather error, then shimmer and temperature |
| Empty list | Temporarily use DevTools Local Overrides on events.json to return `[]`; restore afterward | Empty event panel and disabled RSVP |
| Empty search | Search for a made-up word | No events found message |
| Filters | Search and select a category, then All | Both criteria apply; no extra request is made |
| Favourites | Save and unsave an event, refresh, open Saved events, remove the last saved event | Preference persists; saved empty state appears |
| RSVP | Submit valid name, email and available event | No page reload; success message, spot count decreases, local RSVP persists after refresh |
| Full RSVP | Use a current-dated temporary event with 0 spots if the original full event is already past; restore JSON afterward | Card RSVP disabled, dropdown option unavailable |
| Invalid RSVP | Blank name, whitespace-only name, invalid email | No RSVP saved; useful validation message |
| Storage error | In a disposable test profile, set an invalid JSON value for `rsvps` or `neighbourly-favorites` in Application > Local Storage, then reload | Error and explicit reset option; no silent deletion |
| Responsive | Use mobile device emulation at 320px, 375px, 768px and desktop widths | No horizontal scrolling; cards, nav and form fit |
| Keyboard | Tab through the page, activate buttons with Enter/Space | Visible focus, meaningful button names, working controls |
| Screen reader | Use NVDA, VoiceOver or a screen reader of choice | Labels, headings, landmarks and status changes are announced |
| Reduced motion | DevTools Rendering: emulate prefers-reduced-motion: reduce | Static skeleton instead of animation |
| Lighthouse | DevTools > Lighthouse > Navigation, Mobile, Performance/Accessibility/Best Practices/SEO | Record actual final scores in README |

Do not record a manual test as passed until you have performed it. The final browser and Lighthouse checks were not run in the workspace because its Chromium executable was unavailable.
