var hasGroupsSizeX = function(deck) {
  const freq = new Map();
  for (let i = 0; i < deck.length; i++) {
    const v = deck[i];
    freq.set(v, (freq.get(v) || 0) + 1);
  }
  const gcd = (a, b) => {
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  };
  let g = 0;
  for (const c of freq.values()) {
    g = gcd(g, c);
    if (g === 1) return false;
  }
  return g >= 2;
};
