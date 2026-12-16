// Neighbourly events app
// v0.3 - last updated by contractor

// TODO: move this somewhere safe before launch
var NEWSLETTER_API_KEY = 'DEMO-KEY-not-real-123';
console.log('newsletter key loaded' + NEWSLETTER_API_KEY);

var events = [];
var rsvps = [];

async function loadEvents() {
  const localStorage = 'data/events.json';

  const response = await fetch(localStorage);
  if (!response.ok) {
    throw new Error("Can't fetch data");
  }
  const data = await response.json();
  events = data;

  sortEvents();
  renderEvents(events);
  fillEventSelect();
  console.log('events', events);
}

function sortEvents() {
  events.sort(function (a, b) {
    if (a.date > b.date) return 1;
    return -1;
  });
}

function renderEvents(list) {
  var container = document.getElementById('events');
  container.innerHTML = '';
  for (var i = 0; i < list.length; i++) {
    var ev = list[i];
    var status;
    if (ev.spotsLeft === 0) {
      status = 'Full';
    } else {
      status = ev.spotsLeft + ' spots left';
    }
    container.innerHTML += `
      <div class="card">
        <h3>${ev.title}</h3>
        <div class="event-meta">${ev.date} &middot; ${ev.location} &middot; ${ev.category}</div>
        <p class="event-desc">${ev.description}</p>
        <div class="spots">${status}</div>
        <div class="rsvp-btn" onclick="goToRsvp(${ev.id})">RSVP</div>
      </div>
    `;
  }
}

function fillEventSelect() {
  var select = document.getElementById('event-select');
  for (var i = 0; i < events.length; i++) {
    select.innerHTML +=
      '<option value="' + events[i].id + '">' + events[i].title + '</option>';
  }
}

function goToRsvp(id) {
  document.getElementById('event-select').value = id;
  location.href = '#rsvp';
}

// search
document.getElementById('search').addEventListener('input', function () {
  var term = document.getElementById('search').value.toLowerCase();
  var results = [];
  for (var i = 0; i < events.length; i++) {
    if (events[i].title.toLowerCase().includes(term)) {
      results.push(events[i]);
    }
  }
  renderEvents(results);
});

// category filter
var buttons = document.querySelectorAll('.filter-btn');
for (var b = 0; b < buttons.length; b++) {
  buttons[b].addEventListener('click', function (e) {
    var category = e.target.dataset.category;
    if (category == 'all') {
      renderEvents(events);
      return;
    }
    var results = [];
    for (var i = 0; i < events.length; i++) {
      if (events[i].category == category) {
        results.push(events[i]);
      }
    }
    renderEvents(results);
  });
}

// weather for the centre (Toronto)
async function loadWeather() {
  const url =
    'https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m';

  const weather = document.getElementById('weather');
  weather.innerHTML = weatherLaoding();
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Failed to load weather');
    }

    var data = await response.json();
    document.getElementById('weather').innerHTML =
      'Today at the centre: ' + data.current.temperature_2m + '&deg;C';
    //
  } catch (error) {
    console.error(error);
    weather.innerHTML = weatherError();
  }
}

// Error Widget
function weatherError() {
  return `
    <div class="weather-error">
      <span>Unable to load weather</span>
      <button type="button" onclick="loadWeather()">Retry</button>
    </div>
  `;
}

// Loading Widget
function weatherLaoding() {
  return `
        <div class="shimmer weather-skeleton"></div>
  `;
}

// RSVP form
document.getElementById('rsvp-form').addEventListener('submit', function (e) {
  var name = document.getElementById('name').value;
  var email = document.getElementById('email').value;
  var eventId = document.getElementById('event-select').value;

  if (name == '') {
    alert('Please enter your name');
  }

  var ev;
  for (var i = 0; i < events.length; i++) {
    if (events[i].id == eventId) ev = events[i];
  }

  rsvps.push({ name: name, email: email, event: ev.title });
  localStorage.setItem('rsvps', rsvps);

  document.getElementById('success').innerHTML =
    'Thanks ' + name + ', see you there!';
  renderRecent();
});

function renderRecent() {
  const rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];
  var list = document.getElementById('recent-list');
  list.innerHTML = '';
  for (var i = 0; i < rsvps.length; i++) {
    list.innerHTML +=
      '<li>' + rsvps[i].name + ' is going to ' + rsvps[i].event + '</li>';
  }
}

function init() {
  loadEvents();
  loadWeather();
  renderRecent();
}

init();
