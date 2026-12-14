const test = require('node:test');
const assert = require('node:assert/strict');
const F = require('./rules.js');

const start = () => F.start(() => 0.5);
const ghost = (g) => g.cards.findIndex((c) => c.ghost);
const safe = (g) => g.cards.findIndex((c) => !c.open && !c.ghost);

test('An invalid selection or revealed card does not consume the mirror', () => {
  const g = start();
  F.flip(g, 99, true);
  F.flip(g, 0, true);
  assert.equal(g.mirror, true);
  assert.equal(F.risk(g), 25);
});

test('A mirror spent on a safe card cannot seal a later ghost', () => {
  const g = start();
  F.flip(g, safe(g), true);
  assert.equal(g.mirror, false);
  assert.equal(F.risk(g), 33);
  F.flip(g, ghost(g), true);
  assert.equal(g.cards[ghost(g)].sealed, false);
  F.flip(g, ghost(g));
  assert.deepEqual([g.phase, g.bank, g.last], ['next', 0, 0]);
});

test('Busts and repeated actions preserve previously banked points', () => {
  const g = start();
  F.bank(g);
  assert.equal(g.bank, 14);
  F.bank(g);
  assert.equal(g.bank, 14);
  F.next(g, () => 0.5);
  F.flip(g, ghost(g));
  assert.deepEqual([g.bank, g.last, g.phase], [14, 0, 'next']);
});

test('At hand four the exact target wins; missing by one loses', () => {
  for (const [target, phase] of [[120, 'win'], [119, 'loss']]) {
    const g = start();
    for (let i = 0; i < 3; i++) {
      F.bank(g);
      F.next(g, () => 0.5);
    }
    g.bank = target - F.score(g).total;
    F.bank(g);
    F.next(g);
    assert.deepEqual([g.hand, g.bank, g.phase], [4, target, phase]);
  }
});
