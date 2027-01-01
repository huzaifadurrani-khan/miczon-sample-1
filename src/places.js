// What time it is at each office, and which sky goes with it.
export const hourIn = (zone, date) => { const p = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date), n = (t) => +p.find((x) => x.type === t).value; return { h: n('hour'), m: n('minute') }; };
export const skyAt = (h) => (h < 5 || h >= 19 ? 'night' : h < 11 ? 'morning' : h < 17 ? 'day' : 'evening');
export const clock = ({ h, m }) => `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
const WORD = { night: 'Night', morning: 'Morning', day: 'Afternoon', evening: 'Evening' };
/** The USA has several time zones, so it gets a word and not a time. */
export const place = (zone, exact, date) => { const t = hourIn(zone, date), sky = skyAt(t.h); return { sky, text: exact ? clock(t) : WORD[sky] }; };
