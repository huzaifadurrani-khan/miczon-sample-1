// A small board in the spirit of Arrow Puzzle: an arrow may leave when nothing stands between its head and the edge.
export const SIZE = 6;
export const BOARD = [[[0, 1], [0, 0], [2, 0]], [[1, 1], [2, 1], [2, 3]], [[0, 5], [0, 2]], [[3, 0], [5, 0], [5, 1]], [[1, 5], [1, 2]], [[3, 1], [4, 1], [4, 2]], [[3, 2], [3, 4]], [[5, 2], [5, 4]], [[2, 4], [2, 5], [3, 5]], [[4, 3], [4, 4]], [[4, 5], [6.9, 5]]];
export const FIRST = BOARD.length - 1; // the yellow one, already on its way out
const inside = ([x, y]) => x >= 0 && y >= 0 && x < SIZE && y < SIZE;
export const direction = (arrow) => { const [a, b] = arrow.slice(-2); return [Math.sign(b[0] - a[0]), Math.sign(b[1] - a[1])]; };
export function cells(arrow) {
  const all = new Map();
  for (let i = 1; i < arrow.length; i++) { const [a, b] = [arrow[i - 1], arrow[i]], n = Math.floor(Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1])); for (let s = 0; s <= n; s++) { const c = [a[0] + Math.sign(b[0] - a[0]) * s, a[1] + Math.sign(b[1] - a[1]) * s]; if (inside(c)) all.set(c.join(), c); } }
  return [...all.values()];
}
/** The arrow in the way, or -1 when this one can leave. */
export function blocker(k, left) {
  const [dx, dy] = direction(BOARD[k]), taken = new Map([...left].filter((o) => o !== k).flatMap((o) => cells(BOARD[o]).map((c) => [c.join(), o])));
  let [x, y] = BOARD[k].at(-1);
  for (x += dx, y += dy; inside([x, y]); x += dx, y += dy) if (taken.has(`${x},${y}`)) return taken.get(`${x},${y}`);
  return -1;
}
const px = (v) => v * 60 + 30;
/** The drawing of an arrow that has crept `gone` units forward along its own shape. */
export function shape(arrow, gone = 0) {
  const d = direction(arrow), p = arrow.map(([x, y]) => [px(x), px(y)]), long = p.slice(1).reduce((t, q, i) => t + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
  const e = p.at(-1); p.push([e[0] + d[0] * (gone + 1), e[1] + d[1] * (gone + 1)]);
  const at = (s) => { for (let i = 1; i < p.length; i++) { const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (s <= l || i === p.length - 1) return { i, xy: [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * s / l, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * s / l], turn: Math.atan2(p[i][1] - p[i - 1][1], p[i][0] - p[i - 1][0]) }; s -= l; } return null; };
  const tail = at(gone), head = at(gone + long), [hx, hy] = head.xy, f = (v) => v.toFixed(1);
  return {
    line: [tail.xy, ...p.slice(tail.i, head.i), head.xy].map((q) => q.map(f).join()).join(' '),
    head: [[0, 16], [2.3, 17], [-2.3, 17]].map(([a, r]) => `${f(hx + Math.cos(head.turn + a) * r)},${f(hy + Math.sin(head.turn + a) * r)}`).join(' '),
  };
}
const WAY = { '1,0': 'right', '-1,0': 'left', '0,1': 'down', '0,-1': 'up' };
export const label = (k) => `Arrow pointing ${WAY[direction(BOARD[k]).join()]}, column ${Math.min(SIZE, Math.floor(BOARD[k].at(-1)[0]) + 1)}, row ${BOARD[k].at(-1)[1] + 1}`;
