// The line the app icons hang on: where it runs, and the point at any distance along it. Used for the page itself and for its movement.
const point = ([a, b, c, d], t) => { const u = 1 - t; return [0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]); };
export const APPS = ['flight', 'arrow', 'detector', 'switch', 'outfit', 'chatbot', 'street', 'smartcut', 'gpsphone', 'tts', 'invite', 'cast', 'face', 'restore', 'phone'];
// wide screens and phones have their own line; from and to say which part of it carries icons
export const LINES = {
  dk: { w: 1440, h: 960, size: 92, from: .17, to: .985, curves: [[[1290, 150], [1210, 340], [860, 370], [700, 500]], [[700, 500], [560, 610], [1130, 560], [1290, 640]], [[1290, 640], [1480, 740], [900, 870], [110, 790]]] },
  mb: { w: 390, h: 622, size: 56, from: .13, to: .99, curves: [[[352, 26], [300, 132], [66, 102], [56, 182]], [[56, 182], [50, 262], [330, 202], [338, 302]], [[338, 302], [345, 402], [60, 322], [56, 422]], [[56, 422], [52, 532], [240, 462], [350, 542]]] },
};
/** Measures a line: points with the distance walked so far. */
export function measure(curves) {
  const points = curves.flatMap((c) => Array.from({ length: 81 }, (_, i) => point(c, i / 80))), far = [0];
  for (let i = 1; i < points.length; i++) far.push(far[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  return { points, far, length: far.at(-1) };
}
/** The point at a distance, and the direction there. Past the end it carries on straight. */
export function spot({ points, far, length }, s) {
  let lo = 0, hi = far.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (far[m] <= s) lo = m; else hi = m; }
  const a = points[Math.max(0, lo - 3)], b = points[Math.min(points.length - 1, hi + 3)], angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  if (s >= length) { const e = points.at(-1); return { x: e[0] + Math.cos(angle) * (s - length), y: e[1] + Math.sin(angle) * (s - length), angle }; }
  const f = (s - far[lo]) / (far[hi] - far[lo] || 1);
  return { x: points[lo][0] + (points[hi][0] - points[lo][0]) * f, y: points[lo][1] + (points[hi][1] - points[lo][1]) * f, angle };
}
export const place = (line, k) => line.from + (line.to - line.from) * k / (APPS.length - 1);
/** Icons lean a little with the line and never hang upside down. */
export const lean = (angle, k) => { const d = angle * 180 / Math.PI; return ((((d + 90) % 180) + 180) % 180 - 90) * .35 + (k % 2 ? 4 : -4); };
