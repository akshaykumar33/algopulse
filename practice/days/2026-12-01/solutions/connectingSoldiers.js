const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(input[idx++], 10);

const sets = Array.from({ length: 31 }, () => new Set());
sets[0].add(0);
for (let len = 1; len <= 30; len++) {
  for (let p = 1; p <= len; p++) {
    const l = p - 1, r = len - p;
    for (const sl of sets[l]) {
      for (const sr of sets[r]) {
        sets[len].add(len + 1 + sl + sr);
      }
    }
  }
}

function solve() {
  if (!input.length || !input[0]) return;
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt(), m = nextInt();
    let best = Infinity;
    for (const s of sets[n]) {
      if (s <= m && m - s < best) best = m - s;
    }
    out.push(best === Infinity ? -1 : best);
  }
  console.log(out.join('\n'));
}

solve();
