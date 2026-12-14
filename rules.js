// 夜渡 · 单关教学版 / One-crossing rules
const Ferry = (() => {
  const suits = ['莲', '灯', '蝶'];
  const values = [6, 8, 10];
  function shuffle(list, rng) {
    for (let i = list.length - 1; i > 0; --i) {
      const j = Math.floor(rng() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }
  function deal(first, rng) {
    const face = first ? [0, 1] : shuffle([0, 1, 2], rng).slice(0, 2);
    const back = shuffle([0, 1, 2, first ? 0 : Math.floor(rng() * 3)], rng);
    const ghost = 2 + Math.floor(rng() * 4);
    return face.concat(back).map((suit, i) => ({
      suit, open: i < 2, ghost: i === ghost, sealed: false
    }));
  }
  function start(rng = Math.random) {
    return {hand: 1, bank: 0, mirror: true, cards: deal(true, rng), phase: 'play'};
  }
  function score(g) {
    const face = g.cards.filter(c => c.open && !c.ghost);
    const base = face.reduce((n, c) => n + values[c.suit], 0);
    const mult = 2 ** (face.length - new Set(face.map(c => c.suit)).size);
    return {base, mult, total: base * mult};
  }
  function risk(g) {
    const dark = g.cards.filter(c => !c.open && !c.sealed);
    return dark.some(c => c.ghost) ? Math.round(100 / dark.length) : 0;
  }
  function bank(g, bust = false) {
    if (g.phase !== 'play') return;
    g.last = bust ? 0 : score(g).total;
    g.bank += g.last;
    g.phase = g.bank >= 120 ? 'win' : g.hand === 4 ? 'loss' : 'next';
  }
  function flip(g, i, mirror = false) {
    const c = g.cards[i];
    if (g.phase !== 'play' || !c || c.open || c.sealed || (mirror && !g.mirror)) return;
    if (mirror) g.mirror = false;
    if (c.ghost && mirror) {
      c.sealed = true;
      return;
    }
    c.open = true;
    if (c.ghost || g.cards.every(x => x.open || x.ghost)) bank(g, c.ghost);
  }
  function next(g, rng = Math.random) {
    if (g.phase !== 'next') return;
    g.hand++;
    g.cards = deal(false, rng);
    g.phase = 'play';
  }
  return {suits, values, start, score, risk, bank, flip, next};
})();
if (typeof module !== 'undefined') module.exports = Ferry;

