// Connector engine tests — run: node tests/connector-engine.test.js
// Extracts connectorNodes() / computeConnectors() from index.html and checks
// them against an independent pairwise shared-edge oracle on 2000
// deterministic random rectangular tilings plus fixed cases.
// Originally written by aproxis (fork-aproxis/fix/connector-count-v2).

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
const { connectorNodes, computeConnectors } = new Function(
  extract('connectorNodes') + '\n' + extract('computeConnectors') +
  '\nreturn { connectorNodes, computeConnectors };')();

const key = c => c.x + ',' + c.y;
const keys = list => list.map(key).sort();

// Independent oracle: interior nodes on shared edges of every module pair.
function oracle(mods, w, h) {
  const set = new Set();
  const add = (x, y) => { if (x > 0 && y > 0 && x < w && y < h) set.add(x + ',' + y); };
  for (let i = 0; i < mods.length; i++) for (let j = i + 1; j < mods.length; j++) {
    const a = mods[i], b = mods[j];
    if (a.x + a.wC === b.x || b.x + b.wC === a.x) {
      const x = a.x + a.wC === b.x ? b.x : a.x, lo = Math.max(a.y, b.y), hi = Math.min(a.y + a.hC, b.y + b.hC);
      if (hi > lo) for (let y = lo; y <= hi; y++) add(x, y);
    }
    if (a.y + a.hC === b.y || b.y + b.hC === a.y) {
      const y = a.y + a.hC === b.y ? b.y : a.y, lo = Math.max(a.x, b.x), hi = Math.min(a.x + a.wC, b.x + b.wC);
      if (hi > lo) for (let x = lo; x <= hi; x++) add(x, y);
    }
  }
  return [...set].sort();
}
// Oracle for corner mode: shared-edge nodes that are a corner of some module.
function cornerOracle(mods, w, h) {
  const isCorner = (m, x, y) => (x === m.x || x === m.x + m.wC) && (y === m.y || y === m.y + m.hC);
  return oracle(mods, w, h).filter(k => {
    const [x, y] = k.split(',').map(Number);
    return mods.some(m => isCorner(m, x, y));
  });
}

// Deterministic random tilings: start from one rectangle, split it repeatedly.
let seed = 731;
const rand = n => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed % n; };
for (let k = 0; k < 2000; k++) {
  const w = 2 + rand(25), h = 2 + rand(25), mods = [{x:0, y:0, wC:w, hC:h, role:'std'}];
  for (let n = 0; n < 50; n++) {
    const id = rand(mods.length), m = mods[id], axis = rand(2);
    if (axis === 0 && m.wC > 1) { const cut = 1 + rand(m.wC - 1); mods.splice(id, 1, {...m, wC:cut}, {...m, x:m.x + cut, wC:m.wC - cut}); }
    if (axis === 1 && m.hC > 1) { const cut = 1 + rand(m.hC - 1); mods.splice(id, 1, {...m, hC:cut}, {...m, y:m.y + cut, hC:m.hC - cut}); }
  }
  assert.deepStrictEqual(keys(connectorNodes(mods, w, h)), oracle(mods, w, h));
  assert.deepStrictEqual(keys(computeConnectors(mods, w, h, 'all').conns), oracle(mods, w, h));
  assert.deepStrictEqual(keys(computeConnectors(mods, w, h, 'corner').conns), cornerOracle(mods, w, h));
}

// Fixed cases
const m = (x, y, wC, hC, role = 'std') => ({x, y, wC, hC, role});
const all = (mods, w, h) => computeConnectors(mods, w, h, 'all').conns;
const corner = (mods, w, h) => computeConnectors(mods, w, h, 'corner').conns;
assert.equal(all([m(0,0,8,4)], 8, 4).length, 0);                                      // one module, no seams
assert.equal(all([m(0,0,4,4), m(4,0,4,4)], 8, 4).length, 3);                          // vertical seam: 3 interior sockets
assert.equal(corner([m(0,0,4,4), m(4,0,4,4)], 8, 4).length, 0);                       // ...but its corners are on the outer edge
assert.equal(all([m(0,0,4,4), m(4,0,4,4), m(0,4,4,4), m(4,4,4,4)], 8, 8).length, 13); // cross junction
assert.deepStrictEqual(keys(corner([m(0,0,4,4), m(4,0,4,4), m(0,4,4,4), m(4,4,4,4)], 8, 8)), ['4,4']);
// T-junction: the short module's corner sits on the long module's edge
assert.deepStrictEqual(keys(corner([m(0,0,4,2), m(0,2,2,2), m(2,2,2,2)], 4, 4)), ['2,2']);

// Positions touching a bracket go to mountConns (built into the distance connector)
const withMount = computeConnectors([m(0,0,4,4), m(4,0,1,1,'mount'), m(4,1,4,3), m(5,0,3,1)], 8, 4, 'all');
assert.ok(withMount.mountConns.length > 0);
for (const c of withMount.mountConns) assert.ok(!withMount.conns.some(d => d.x === c.x && d.y === c.y));
assert.deepStrictEqual(keys(withMount.mountConns), ['4,1', '5,1']);

console.log(JSON.stringify({ randomLayoutsPassed: 2000, fixedCasesPassed: 8 }));
