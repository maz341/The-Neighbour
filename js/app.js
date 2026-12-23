// Neighbourly events app

let events = [];
let rsvps = [];
let savedEvents = [];
let selectedCategory = 'all';
let eventsLoaded = false;
let rsvpError = false;
let savedError = false;

const eventsContainer = document.getElementById('events');
const eventSelect = document.getElementById('event-select');
const submitButton = document.getElementById('rsvp-submit');
const filterButtons = document.querySelectorAll('.filter-btn');
const search = document.getElementById('search');

// Show a success or error message without using HTML.
function showMessage(id, text, type) {
  const message = document.getElementById(id);
  message.textContent = text;
  message.className = type;
}

// Loading widget for one event card
function eventsSkeleton() {
  return `
    <div class="card" aria-hidden="true">
      <div class="shimmer skeleton-title"></div>
      <div class="shimmer skeleton-meta"></div>
      <div class="shimmer skeleton-description-1"></div>
      <div class="shimmer skeleton-description-2"></div>
      <div class="shimmer skeleton-description-3"></div>
      <div class="shimmer skeleton-spots"></div>
      <div class="shimmer skeleton-rsvp-button"></div>
    </div>
  `;
}

function eventsLoading() {
  let html = '';
  for (let i = 0; i < 3; i++) {
    html = html + eventsSkeleton();
  }
  return html;
}

function eventsError() {
  return `
    <div class="events-error">
      <h3>Unable to load events</h3>
      <p>Please check your connection and try again.</p>
      <button type="button" class="retry-btn" onclick="loadEvents()">Retry</button>
    </div>
  `;
}

function eventsEmpty() {
  let message = 'Try a different search or category.';
  if (events.length === 0) message = 'There are no upcoming events right now.';
  if (selectedCategory === 'saved')
    message = 'No saved events found. Save an event or change your search.';
  // These messages are fixed strings, not user input.
  return `<div class="events-empty"><h3>No events found</h3><p>${message}</p></div>`;
}

// Stop users from filtering while the events are not available.
function enableFilters(enabled) {
  search.disabled = !enabled;
  for (let i = 0; i < filterButtons.length; i++) {
    const button = filterButtons[i];
    button.disabled = !enabled;
    if (button.dataset.category === 'saved' && savedError) {
      button.disabled = true;
    }
  }
}

// The JSON dates are in month/day/year format.
function eventDate(date) {
  const parts = date.split('/');
  return new Date(Number(parts[2]), Number(parts[0]) - 1, Number(parts[1]));
}

function sortEvents() {
  events.sort(function (a, b) {
    return eventDate(a.date) - eventDate(b.date);
  });
}

async function loadEvents() {
  eventsLoaded = false;
  enableFilters(false);
  eventsContainer.innerHTML = eventsLoading();
  eventsContainer.setAttribute('aria-busy', 'true');
  document.getElementById('events-status').textContent = 'Loading events...';
  eventSelect.innerHTML = '<option value="">Loading events...</option>';
  eventSelect.disabled = true;
  submitButton.disabled = true;

  try {
    const response = await fetch('data/events.json');

    if (!response.ok) {
      throw new Error('Failed to load events');
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error('Invalid event data');
    }

    const today = eventDate(
      new Date().toLocaleDateString('en-US', {
        timeZone: 'America/Toronto',
      }),
    );
    events = [];
    for (let i = 0; i < data.length; i++) {
      const ev = data[i];
      if (
        !ev ||
        typeof ev.title !== 'string' ||
        typeof ev.location !== 'string' ||
        typeof ev.date !== 'string' ||
        typeof ev.category !== 'string' ||
        typeof ev.description !== 'string' ||
        !Number.isInteger(ev.id) ||
        !Number.isInteger(ev.spotsLeft) ||
        ev.spotsLeft < 0 ||
        isNaN(eventDate(ev.date))
      ) {
        throw new Error('Invalid event');
      }
      if (eventDate(ev.date) >= today) {
        events.push(ev);
      }
    }

    sortEvents();
    eventsLoaded = true;
    enableFilters(true);
    filterEvents();
    fillEventSelect();
  } catch (error) {
    console.error(error);
    events = [];
    eventsLoaded = false;
    enableFilters(false);
    eventsContainer.innerHTML = eventsError();
    document.getElementById('events-status').textContent =
      'Events could not be loaded.';
    eventSelect.innerHTML = '<option value="">Unable to load events</option>';
    eventSelect.disabled = true;
    submitButton.disabled = true;
  }
  eventsContainer.setAttribute('aria-busy', 'false');
}

// Count the spots taken by RSVPs saved in this browser.
function getSpotsLeft(ev) {
  let spots = ev.spotsLeft;
  for (let i = 0; i < rsvps.length; i++) {
    if (
      rsvps[i].eventId === ev.id ||
      (rsvps[i].eventId == null && rsvps[i].event === ev.title)
    ) {
      spots = spots - 1;
    }
  }
  return Math.max(0, spots);
}

function renderEvents(list) {
  eventsContainer.innerHTML = '';
  document.getElementById('events-status').textContent =
    list.length + ' events';

  if (list.length === 0) {
    eventsContainer.innerHTML = eventsEmpty();
    return;
  }

  for (let i = 0; i < list.length; i++) {
    const ev = list[i];
    const spotsLeft = getSpotsLeft(ev);
    const card = document.createElement('article');
    card.className = 'card';

    // This HTML is fixed. Event data is added with textContent.
    card.innerHTML = `
      <h3></h3>
      <div class="event-meta"></div>
      <p class="event-desc"></p>
      <div class="spots"></div>
      <div class="card-actions">
        <button type="button" class="rsvp-btn">RSVP</button>
        <button type="button" class="save-btn"></button>
      </div>
    `;

    card.querySelector('h3').textContent = ev.title;
    card.querySelector('.event-meta').textContent =
      ev.date + ' · ' + ev.location + ' · ' + ev.category;
    card.querySelector('.event-desc').textContent = ev.description;

    const spots = card.querySelector('.spots');
    if (spotsLeft === 0) {
      spots.textContent = 'Full';
      spots.className = 'spots full';
    } else {
      spots.textContent = spotsLeft + ' spots left';
    }

    const button = card.querySelector('.rsvp-btn');
    button.disabled = spotsLeft === 0 || rsvpError;
    button.setAttribute('aria-label', 'RSVP for ' + ev.title);
    button.onclick = function () {
      goToRsvp(ev.id);
    };

    const saveButton = card.querySelector('.save-btn');
    const isSaved = savedEvents.includes(ev.id);
    saveButton.id = 'save-' + ev.id;
    saveButton.textContent = isSaved ? '♥ Saved' : '♡ Save';
    saveButton.disabled = savedError;
    saveButton.setAttribute('aria-pressed', String(isSaved));
    saveButton.setAttribute(
      'aria-label',
      (isSaved ? 'Unsave ' : 'Save ') + ev.title,
    );
    saveButton.onclick = function () {
      toggleSaved(ev.id);
    };

    eventsContainer.appendChild(card);
  }
}

// Search and categories use the same function so they work together.
function filterEvents() {
  if (!eventsLoaded) return;

  const term = search.value.trim().toLowerCase();
  let results = [];

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    const matchesSearch =
      ev.title.toLowerCase().includes(term) ||
      ev.location.toLowerCase().includes(term);
    let matchesCategory =
      selectedCategory === 'all' || ev.category === selectedCategory;

    if (selectedCategory === 'saved') {
      matchesCategory = savedEvents.includes(ev.id);
    }

    if (matchesSearch && matchesCategory) {
      results.push(ev);
    }
  }
  renderEvents(results);
}

search.addEventListener('input', filterEvents);

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener('click', function (e) {
    selectedCategory = e.currentTarget.dataset.category;
    for (let j = 0; j < filterButtons.length; j++) {
      const button = filterButtons[j];
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.category === selectedCategory),
      );
    }
    filterEvents();
  });
}

// Only available events can be selected for an RSVP.
function fillEventSelect() {
  if (!eventsLoaded) return;
  eventSelect.innerHTML = '<option value="">Choose an event</option>';
  let available = 0;

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    const option = document.createElement('option');
    option.value = ev.id;
    option.textContent = ev.title;

    if (getSpotsLeft(ev) === 0) {
      option.textContent = ev.title + ' (Full)';
      option.disabled = true;
    } else {
      available++;
    }
    eventSelect.appendChild(option);
  }

  if (available === 0) {
    eventSelect.innerHTML = '<option value="">No available events</option>';
  }
  eventSelect.disabled = available === 0;
  submitButton.disabled = available === 0 || rsvpError;
}

function goToRsvp(id) {
  eventSelect.value = id;
  location.href = '#rsvp';
  document.getElementById('name').focus();
}

// Weather - same loading and error pattern as the events
function weatherLoading() {
  return `
    <span class="sr-only">Loading weather...</span>
    <div class="shimmer weather-skeleton" aria-hidden="true"></div>
  `;
}

function weatherError() {
  return `
    <div class="weather-error">
      <span class="error">Unable to load weather</span>
      <button type="button" class="retry-btn" onclick="loadWeather()">Retry</button>
    </div>
  `;
}

async function loadWeather() {
  const url =
    'https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m';
  const weather = document.getElementById('weather');
  weather.innerHTML = weatherLoading();

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) {
      throw new Error('Failed to load weather');
    }

    const data = await response.json();
    if (!data.current || data.current.temperature_2m == null) {
      weather.innerHTML =
        '<span>Weather unavailable.</span> <button type="button" class="retry-btn" onclick="loadWeather()">Retry</button>';
      return;
    }

    if (typeof data.current.temperature_2m !== 'number') {
      throw new Error('Invalid temperature');
    }
    weather.textContent =
      'Today at the centre: ' + data.current.temperature_2m + '°C';
  } catch (error) {
    console.error(error);
    weather.innerHTML = weatherError();
  }
}

// Favourite events - save event IDs in localStorage.
function loadSavedEvents() {
  try {
    savedEvents =
      JSON.parse(localStorage.getItem('neighbourly-favorites')) || [];
    if (!Array.isArray(savedEvents)) {
      throw new Error('Invalid saved events');
    }
    for (let i = 0; i < savedEvents.length; i++) {
      if (!Number.isInteger(savedEvents[i]))
        throw new Error('Invalid saved event ID');
    }
    savedError = false;
    showMessage('saved-status', '', '');
  } catch (error) {
    savedEvents = [];
    savedError = true;
    showMessage(
      'saved-status',
      'Unable to read favourite events. Reset saved events to recover.',
      'error',
    );
  }
  document.getElementById('reset-saved').hidden = !savedError;
}

function toggleSaved(id) {
  // Use a copy so the UI changes only once localStorage succeeds.
  const updated = savedEvents.slice();
  const index = updated.indexOf(id);
  if (index === -1) {
    updated.push(id);
  } else {
    updated.splice(index, 1);
  }

  try {
    localStorage.setItem('neighbourly-favorites', JSON.stringify(updated));
    savedEvents = updated;
    showMessage(
      'saved-status',
      index === -1 ? 'Event saved!' : 'Event removed from favourites.',
      'success',
    );
    filterEvents();

    const button = document.getElementById('save-' + id);
    if (button) button.focus();
    else document.querySelector('[data-category="saved"]').focus();
  } catch (error) {
    showMessage(
      'saved-status',
      'Unable to save this change. Please try again.',
      'error',
    );
  }
}

// Read RSVPs saved during previous visits.
function loadRsvps() {
  try {
    rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];
    if (!Array.isArray(rsvps)) {
      throw new Error('Invalid RSVP data');
    }
    for (let i = 0; i < rsvps.length; i++) {
      if (
        !rsvps[i] ||
        typeof rsvps[i].name !== 'string' ||
        typeof rsvps[i].event !== 'string'
      ) {
        throw new Error('Invalid RSVP');
      }
    }
    rsvpError = false;
    renderRecent();
  } catch (error) {
    rsvps = [];
    rsvpError = true;
    showMessage(
      'recent-status',
      'Saved RSVPs could not be read. Reset them to continue.',
      'error',
    );
    document.getElementById('recent-list').innerHTML = '';
  }
  document.getElementById('reset-rsvps').hidden = !rsvpError;
}

function renderRecent() {
  const list = document.getElementById('recent-list');
  list.innerHTML = '';
  showMessage('recent-status', rsvps.length === 0 ? 'No RSVPs yet.' : '', '');

  for (let i = rsvps.length - 1; i >= 0; i--) {
    const item = document.createElement('li');
    item.textContent = rsvps[i].name + ' is going to ' + rsvps[i].event;
    list.appendChild(item);
  }
}

// Reset damaged browser storage only when the user chooses to.
function resetStorage(key) {
  if (!confirm('Reset these saved records in this browser?')) return;
  try {
    localStorage.removeItem(key);
    loadSavedEvents();
    loadRsvps();
    enableFilters(eventsLoaded);
    fillEventSelect();
    filterEvents();
  } catch (error) {
    const id = key === 'rsvps' ? 'recent-status' : 'saved-status';
    showMessage(id, 'Unable to reset saved data.', 'error');
  }
}

document.getElementById('reset-saved').onclick = function () {
  resetStorage('neighbourly-favorites');
};

document.getElementById('reset-rsvps').onclick = function () {
  resetStorage('rsvps');
};

// RSVP form
document.getElementById('rsvp-form').addEventListener('submit', function (e) {
  // Stop the browser from reloading the page.
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email');
  const eventId = Number(eventSelect.value);
  if (name === '') {
    showMessage('success', 'Please enter your name.', 'error');
    return;
  }
  if (!email.value || !email.validity.valid) {
    showMessage('success', 'Please enter a valid email address.', 'error');
    return;
  }

  let ev;
  for (let i = 0; i < events.length; i++) {
    if (events[i].id === eventId) {
      ev = events[i];
      break;
    }
  }

  if (!eventsLoaded || rsvpError || !ev) {
    showMessage('success', 'Please choose an available event.', 'error');
    return;
  }
  if (getSpotsLeft(ev) === 0) {
    showMessage(
      'success',
      'This event is full. Choose another event.',
      'error',
    );
    return;
  }

  const updated = rsvps.slice();
  updated.push({ name: name, event: ev.title, eventId: ev.id });

  try {
    localStorage.setItem('rsvps', JSON.stringify(updated));
    rsvps = updated;
    showMessage(
      'success',
      'Thanks ' + name + '! Your RSVP was saved in this browser.',
      'success',
    );
    document.getElementById('rsvp-form').reset();
    renderRecent();
    filterEvents();
    fillEventSelect();
  } catch (error) {
    showMessage(
      'success',
      'Unable to save your RSVP. Please try again.',
      'error',
    );
  }
});

function init() {
  loadSavedEvents();
  loadRsvps();
  loadEvents();
  loadWeather();
}

init();
