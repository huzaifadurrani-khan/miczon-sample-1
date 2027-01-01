import test from 'node:test';
import assert from 'node:assert/strict';
import { BOARD, blocker, cells, shape } from '../src/puzzle.js';
import { fileProblem, problem } from '../src/checks.js';
import { LINES, measure, spot } from '../src/line.js';

test('no two arrows share a square', () => { const all = BOARD.flatMap((a) => cells(a).map(String)); assert.equal(new Set(all).size, all.length); });
test('the board starts with arrows that are stuck, and can always be cleared', () => {
  const left = new Set(BOARD.keys()); assert.ok([...left].filter((k) => blocker(k, left) >= 0).length >= 3);
  while (left.size) { const k = [...left].find((o) => blocker(o, left) < 0); assert.notEqual(k, undefined, `stuck with ${left.size}`); left.delete(k); }
});
test('a leaving arrow keeps its length', () => {
  const long = (s) => { const p = s.split(' ').map((q) => q.split(',').map(Number)); return p.slice(1).reduce((t, q, i) => t + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0); };
  for (const a of BOARD) for (const gone of [25, 70, 400]) assert.ok(Math.abs(long(shape(a, gone).line) - long(shape(a).line)) < .5);
});
test('the line carries on past its end without a jump', () => { for (const l of Object.values(LINES)) { const r = measure(l.curves), a = spot(r, r.length - 1), b = spot(r, r.length + 1); assert.ok(Math.hypot(a.x - b.x, a.y - b.y) < 2.5); } });
test('a CV must be a PDF or Word file up to 5 MB', () => {
  const f = (name, size) => ({ name, size });
  assert.equal(fileProblem(f('cv.pdf', 900)), ''); assert.equal(fileProblem(f('CV.DOCX', 5 * 1024 * 1024)), '');
  for (const bad of [undefined, f('cv.exe', 9), f('cv.pdf.exe', 9), f('cv.pdf', 0), f('cv.pdf', 5 * 1024 * 1024 + 1)]) assert.notEqual(fileProblem(bad), '');
  assert.notEqual(problem('work', ' '), ''); assert.equal(problem('work', 'Admin'), '');
});
