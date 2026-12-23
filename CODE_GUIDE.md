# Code Guide

This is a simple guide for the live presentation, not additional application code.

## Main variables

- events: upcoming events from events.json.
- rsvps: saved local RSVPs.
- savedEvents: IDs of favourite events.
- selectedCategory: the current selected filter.
- eventsLoaded: tells us whether the data has loaded.
- rsvpError and savedError: prevent updates when browser storage cannot be read safely.

## Functions

| Function | What it does |
|---|---|
| eventsSkeleton() | Returns the HTML for one loading card. |
| eventsLoading() | Uses a loop to return three loading cards. |
| loadEvents() | Shows loading, fetches data, sorts the upcoming events, and catches errors. |
| renderEvents(list) | Makes the actual cards, or shows the empty state. |
| filterEvents() | Uses a for loop to search and filter the events. |
| fillEventSelect() | Adds events to the RSVP dropdown. |
| loadWeather() | Uses fetch, async/await and try-catch to show weather or an error. |
| toggleSaved(id) | Adds or removes an event ID, then saves the array to localStorage. |
| loadRsvps() | Reads RSVP data from localStorage. |
| renderRecent() | Displays saved RSVPs. |
| getSpotsLeft(ev) | Counts the locally saved RSVPs for an event and subtracts them from the original spots. |

## Things to practise

- Explain how a loading skeleton is removed when innerHTML is replaced.
- Explain why response.ok is checked.
- Explain why JSON.stringify() is needed before localStorage.setItem().
- Explain why preventDefault() stops the form from reloading.
- Explain why textContent is used for user and event data.
- Change the number of loading cards from 3 to 4.
- Change the animation duration from 1.5s to 2s.
- Update the search to match an additional event property.

## Why the page sometimes shows a storage error

The original app saved the RSVP array without JSON.stringify(). That can leave old invalid data in localStorage. If that happens, click Reset saved RSVPs and confirm. This clears only the RSVP records, not favourites. Valid saved data is preserved on normal refresh.
