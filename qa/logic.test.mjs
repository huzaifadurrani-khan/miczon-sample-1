import test from 'node:test';
import assert from 'node:assert/strict';
import { clock, place, skyAt } from '../src/places.js';

test('every hour has the right sky', () => {
  assert.deepEqual([0, 4, 5, 10, 11, 16, 17, 18, 19, 23].map(skyAt), ['night', 'night', 'morning', 'morning', 'day', 'day', 'evening', 'evening', 'night', 'night']);
});
test('clock reads midnight and noon correctly', () => {
  assert.equal(clock({ h: 0, m: 5 }), '12:05 am'); assert.equal(clock({ h: 12, m: 0 }), '12:00 pm'); assert.equal(clock({ h: 23, m: 59 }), '11:59 pm');
});
test('places use their own time zone, summer time included', () => {
  const winter = new Date('2027-01-15T12:00:00Z'), summer = new Date('2027-07-15T12:00:00Z');
  assert.equal(place('Europe/London', '1', winter).text, '12:00 pm'); assert.equal(place('Europe/London', '1', summer).text, '1:00 pm');
  assert.equal(place('Asia/Dubai', '1', winter).text, '4:00 pm'); assert.equal(place('Asia/Karachi', '1', winter).text, '5:00 pm');
  assert.deepEqual(place('America/Chicago', '', winter), { sky: 'morning', text: 'Morning' });
});
