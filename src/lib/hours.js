// Opening hours, for the page and the reservation form. Days count from 0, Sunday.

const dayNames = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
];

const pad = (number) => String(number).padStart(2, '0');

export const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export const toTime = (minutes) =>
  `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;

const period = (time) => (toMinutes(time) < 12 * 60 ? 'am' : 'pm');

const clock = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return `${hours % 12 || 12}${minutes ? `:${pad(minutes)}` : ''}`;
};

// "19:00" as "7:00 pm".
export const timeLabel = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return `${hours % 12 || 12}:${pad(minutes)} ${period(time)}`;
};

// [2, 3, 4] as "Tuesday to Thursday". The days must follow one another.
export const daysLabel = (days) => {
  const first = dayNames[days[0]];
  const last = dayNames[days[days.length - 1]];
  if (days.length === 1) return first;
  return `${first} ${days.length === 2 ? 'and' : 'to'} ${last}`;
};

// "5 to 9:30 pm", or "Closed" for days without hours.
export const hoursLabel = ({ open, close }) => {
  if (!open) return 'Closed';
  const start = period(open) === period(close) ? '' : ` ${period(open)}`;
  return `${clock(open)}${start} to ${clock(close)} ${period(close)}`;
};

// Every time a table can be booked on that day of the week, before any have passed.
export const seatingsFor = (hours, day) => {
  const { open, close } = hours.week.find(({ days }) => days.includes(day));
  const times = [];
  if (!open) return times;
  const last = toMinutes(close) - hours.lastSeatingBeforeClose;
  for (let at = toMinutes(open); at <= last; at += hours.seatingEvery) {
    times.push(toTime(at));
  }
  return times;
};

export const closedMessage = (day) => `We are closed on ${dayNames[day]}s.`;
