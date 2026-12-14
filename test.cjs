const assert = require('node:assert/strict');
const F = require('./rules.js');
for (let seed = 1; seed <= 500; ++seed) {
  let n = seed;
  const rng = () => (n = n * 16807 % 2147483647) / 2147483647;
  const g = F.start(rng);
  assert.equal(F.score(g).total, 14);
  assert.equal(F.risk(g), 25);
  const i = g.cards.findIndex(c => c.ghost);
  F.flip(g, i, true);
  assert.equal(F.risk(g), 0);
  assert.equal(g.mirror, false);
  F.flip(g, i);
  assert.equal(g.phase, 'play');
  g.cards.forEach((_, j) => F.flip(g, j));
  assert.equal(g.phase, 'win');
  const saved = g.bank;
  F.bank(g);
  assert.equal(g.bank, saved);
  const h = F.start(rng);
  F.flip(h, h.cards.findIndex(c => c.ghost));
  assert.equal(h.bank, 0);
  for (let j = 0; j < 3; j++) {
    F.next(h, rng);
    F.bank(h);
  }
  assert.equal(h.phase, 'loss');
}
console.log('500 seeds passed');

