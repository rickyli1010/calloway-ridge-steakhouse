import assert from 'node:assert/strict';
import { test } from 'node:test';

import hours from '../src/data/hours.json' with { type: 'json' };
import {
  closedMessage,
  daysLabel,
  hoursLabel,
  seatingsFor,
  timeLabel
} from '../src/lib/hours.js';

test('every day of the week appears once', () => {
  const days = hours.week.flatMap((row) => row.days);
  assert.deepEqual(days.sort(), [0, 1, 2, 3, 4, 5, 6]);
});

test('labels days', () => {
  assert.equal(daysLabel([1]), 'Monday');
  assert.equal(daysLabel([5, 6]), 'Friday and Saturday');
  assert.equal(daysLabel([2, 3, 4]), 'Tuesday to Thursday');
});

test('labels hours', () => {
  assert.equal(hoursLabel({}), 'Closed');
  assert.equal(hoursLabel({ open: '17:00', close: '21:30' }), '5 to 9:30 pm');
  assert.equal(hoursLabel({ open: '11:30', close: '14:00' }), '11:30 am to 2 pm');
  assert.equal(timeLabel('12:00'), '12:00 pm');
  assert.equal(timeLabel('00:30'), '12:30 am');
});

test('seats guests from opening until an hour before closing', () => {
  const ends = (day) => {
    const times = seatingsFor(hours, day);
    return [times[0], times.at(-1), times.length];
  };
  assert.deepEqual(ends(0), ['16:00', '20:00', 9]);
  assert.deepEqual(ends(3), ['17:00', '20:30', 8]);
  assert.deepEqual(ends(5), ['17:00', '21:30', 10]);
});

test('seats nobody on a closed day', () => {
  assert.deepEqual(seatingsFor(hours, 1), []);
  assert.equal(closedMessage(1), 'We are closed on Mondays.');
});
