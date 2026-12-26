var findRotateSteps = function(ring, key) {
  const n = ring.length;
  const m = key.length;
  const pos = Array.from({ length: 26 }, () => []);
  for (let i = 0; i < n; i++) {
    pos[ring.charCodeAt(i) - 97].push(i);
  }
  const dist = (a, b) => {
    const d = Math.abs(a - b);
    return d < n - d ? d : n - d;
  };
  let prev = new Map();
  prev.set(0, 0);
  for (let i = 0; i < m; i++) {
    const ch = key.charCodeAt(i) - 97;
    const cur = new Map();
    for (const p of pos[ch]) {
      let best = Infinity;
      for (const [q, cost] of prev.entries()) {
        const val = cost + dist(q, p) + 1;
        if (val < best) best = val;
      }
      cur.set(p, best);
    }
    prev = cur;
  }
  let ans = Infinity;
  for (const cost of prev.values()) {
    if (cost < ans) ans = cost;
  }
  return ans;
};

if (require.main === module) {
  const tests = [
    { input: ['godding', 'gd'], expected: 4 },
    { input: ['godding', 'godding'], expected: 13 }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = findRotateSteps(...t.input);
    const ok = got === t.expected;
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = findRotateSteps;
