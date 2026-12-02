import hours from '../data/hours.json';
import { closedMessage, seatingsFor, timeLabel, toMinutes } from '../lib/hours.js';

// Dates and times

const pad = (number) => String(number).padStart(2, '0');

// The date in the visitor's own time zone, as date inputs expect it.
const toValue = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const fromValue = (value) => {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
};

const seatingsOn = (date) => seatingsFor(hours, date.getDay());

const now = new Date();
const today = toValue(now);

// The next evening the restaurant is open, starting tomorrow.
const firstOpen = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
while (!seatingsOn(firstOpen).length) firstOpen.setDate(firstOpen.getDate() + 1);

document
  .querySelector(`.week [data-days~="${now.getDay()}"]`)
  .classList.add('is-today');

const timesFor = (value) => {
  if (!value) return [];
  const earliest =
    value === today ? now.getHours() * 60 + now.getMinutes() + 30 : 0;
  return seatingsOn(fromValue(value)).filter((time) => toMinutes(time) >= earliest);
};

// Reservation form

const form = document.querySelector('#book');
const status = form.querySelector('.book__status');
const notice = status.textContent;

const fillTimes = () => {
  const { date, time } = form.elements;
  const times = timesFor(date.value);
  const kept = times.includes(time.value) ? time.value : null;
  time.replaceChildren(...times.map((at) => new Option(timeLabel(at), at)));
  if (!times.length) time.append(new Option('No tables', ''));
  time.disabled = !times.length;
  time.value = kept ?? (times.includes('19:00') ? '19:00' : times[0] ?? '');
};

form.elements.date.min = today;
form.elements.date.value = toValue(firstOpen);
form.elements.date.addEventListener('change', fillTimes);
fillTimes();

// Checks

const checks = {
  date: ({ value }) => {
    if (!value) return 'Choose a date.';
    if (value < today) return 'Choose a later date.';
    if (!seatingsOn(fromValue(value)).length) {
      return closedMessage(fromValue(value).getDay());
    }
    if (!timesFor(value).length) return 'No tables left.';
    return '';
  },
  name: ({ value }) => (value.trim() ? '' : 'Enter the name for the table.'),
  email: ({ validity, value }) =>
    value.trim() && validity.valid
      ? ''
      : 'Use an address like name@example.com.'
};

const check = (name) => {
  const field = form.elements[name];
  const message = checks[name](field);
  document.querySelector(`#${name}-error`).textContent = message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
};

for (const name of Object.keys(checks)) {
  form.elements[name].addEventListener('change', () => {
    check(name);
    status.textContent = notice;
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const wrong = Object.keys(checks).filter((name) => !check(name));
  if (wrong.length) {
    status.textContent = notice;
    form.elements[wrong[0]].focus();
    return;
  }

  // This sample has nowhere to send a booking, and says so.
  const { party, date, time } = form.elements;
  const day = fromValue(date.value).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });
  const guests = party.value === '1' ? '1 guest' : `${party.value} guests`;
  status.textContent = `Nothing was sent, because this is a sample site. A working one would now request a table for ${guests} on ${day} at ${timeLabel(time.value)}.`;
});

form.querySelector('[type="submit"]').disabled = false;
