// Brick row tiler tests — run: node tests/brick-course.test.js
// Extracts brickCourse() from index.html and checks, for every width up to
// 148 cells and every printer's size set, that a row:
//   - covers exactly the requested width with allowed sizes,
//   - is a palindrome (left-right symmetric layout),
//   - never lines up more seams with its neighbour than a brute-force
//     search over all palindromic tilings would (small widths),
//   - staggers against a plain half-bond neighbour whenever possible.

const fs = require('fs');
const path = require('path');
const assert = require('assert');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
function extract(name) {
  const marker = `function ${name}(`;
  const start = html.indexOf(marker);
  assert.ok(start >= 0, `${name}() not found in index.html`);
  let depth = 0, end = -1, opened = false;
  for (let i = start; i < html.length; i++) {
    const ch = html[i];
    if (ch === '{') { depth++; opened = true; }
    else if (ch === '}') { depth--; if (opened && depth === 0) { end = i + 1; break; } }
  }
  assert.ok(end > 0, `Could not parse ${name}() body`);
  return html.slice(start, end);
}
const { brickCourse } = new Function(
  'const _brickCache = new Map();\n' +
  'function plainTile() { throw new Error("plainTile fallback should not be needed"); }\n' +
  extract('brickCourse') + '\nreturn { brickCourse };')();

const seamsOf = seq => { const s = new Set(); let x = 0; for (const p of seq.slice(0, -1)) { x += p; s.add(x); } return s; };
const hits = (seq, avoid) => [...seamsOf(seq)].filter(p => avoid.has(p)).length;
const isPal = seq => seq.every((v, i) => v === seq[seq.length - 1 - i]);

// All palindromic tilings (small widths only) → minimum achievable hits.
function bruteMinHits(total, allowed, avoid) {
  let best = Infinity;
  const rec = (left, acc) => {
    if (left < 0) return;
    if (left === 0) { if (isPal(acc)) best = Math.min(best, hits(acc, avoid)); return; }
    for (const s of allowed) rec(left - s, [...acc, s]);
  };
  rec(total, []);
  return best;
}

const SETS = { mini: [1, 2, 3, 4], standard: [1, 2, 3, 4, 5, 6], xl: [1, 2, 3, 4, 5, 6, 7, 8] };
let checked = 0, brute = 0;
for (const [name, allowed] of Object.entries(SETS)) {
  for (let total = 1; total <= 148; total++) {
    // Neighbour: the zero-avoid tiling of the same width (what a grid row would use).
    const neighbour = brickCourse(total, allowed, new Set());
    const avoid = seamsOf(neighbour);
    for (const seq of [neighbour, brickCourse(total, allowed, avoid)]) {
      assert.strictEqual(seq.reduce((a, b) => a + b, 0), total, `${name} ${total}: wrong width ${seq}`);
      assert.ok(seq.every(s => allowed.includes(s)), `${name} ${total}: size not allowed ${seq}`);
      assert.ok(isPal(seq), `${name} ${total}: not a palindrome ${seq}`);
    }
    const staggered = brickCourse(total, allowed, avoid);
    if (total <= 18) {
      const min = bruteMinHits(total, allowed, avoid);
      assert.strictEqual(hits(staggered, avoid), min, `${name} ${total}: ${hits(staggered, avoid)} aligned seams, ${min} possible (${staggered} vs ${neighbour})`);
      brute++;
    }
    // A width that fits two or more max-size pieces always has a staggered option.
    if (total >= 2 * allowed[allowed.length - 1] + 1) {
      assert.ok(hits(staggered, avoid) < Math.max(1, avoid.size), `${name} ${total}: no stagger (${staggered} vs ${neighbour})`);
    }
    checked++;
  }
}
// Largest-parts mode: any order of pieces. Never more aligned seams or
// more pieces than the symmetric row, and never more pieces than needed
// for the stagger it achieves (brute force on small widths).
function bruteBest(total, allowed, avoid) {
  let best = null;
  const rec = (left, acc) => {
    if (left < 0) return;
    if (left === 0) {
      const c = [hits(acc, avoid), acc.length];
      if (!best || c[0] < best[0] || (c[0] === best[0] && c[1] < best[1])) best = c;
      return;
    }
    for (const s of allowed) rec(left - s, [...acc, s]);
  };
  rec(total, []);
  return best;
}
let largestChecked = 0;
for (const [name, allowed] of Object.entries(SETS)) {
  for (let total = 1; total <= 148; total++) {
    const avoid = seamsOf(brickCourse(total, allowed, new Set()));
    const pal = brickCourse(total, allowed, avoid);
    const big = brickCourse(total, allowed, avoid, true, seamsOf(pal));
    assert.strictEqual(big.reduce((a, b) => a + b, 0), total, `largest ${name} ${total}: wrong width ${big}`);
    assert.ok(big.every(s => allowed.includes(s)), `largest ${name} ${total}: size not allowed ${big}`);
    const [hb, hp] = [hits(big, avoid), hits(pal, avoid)];
    assert.ok(hb < hp || (hb === hp && big.length <= pal.length), `largest ${name} ${total}: worse than symmetric (${big} vs ${pal})`);
    if (total <= 16) {
      const [bh, bn] = bruteBest(total, allowed, avoid);
      assert.deepStrictEqual([hb, big.length], [bh, bn], `largest ${name} ${total}: ${big} not optimal`);
    }
    largestChecked++;
  }
}

console.log(JSON.stringify({ widthsChecked: checked, bruteForceChecked: brute, largestChecked }));
