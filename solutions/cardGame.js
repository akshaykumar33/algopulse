const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);
const nextStr = () => data[ptr++];

const suits = ['C', 'D', 'H', 'S'];
const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const trump = nextStr();
    const groups = { C: [], D: [], H: [], S: [] };
    for (let i = 0; i < 2 * n; i++) {
      const card = nextStr();
      groups[card[1]].push(card);
    }
    for (let s = 0; s < 4; s++) {
      groups[suits[s]].sort((a, b) => a.charCodeAt(0) - b.charCodeAt(0));
    }
    const pairs = [];
    const leftover = [];
    for (let s = 0; s < 4; s++) {
      const suit = suits[s];
      if (suit === trump) continue;
      const g = groups[suit];
      for (let i = 0; i + 1 < g.length; i += 2) {
        pairs.push(g[i] + ' ' + g[i + 1]);
      }
      if (g.length % 2 === 1) leftover.push(g[g.length - 1]);
    }
    const tr = groups[trump];
    if (tr.length < leftover.length || (tr.length - leftover.length) % 2 !== 0) {
      out.push('IMPOSSIBLE');
      continue;
    }
    let idx = 0;
    for (let i = 0; i < leftover.length; i++) {
      pairs.push(leftover[i] + ' ' + tr[idx++]);
    }
    while (idx + 1 < tr.length) {
      pairs.push(tr[idx] + ' ' + tr[idx + 1]);
      idx += 2;
    }
    for (let i = 0; i < pairs.length; i++) out.push(pairs[i]);
  }
}

solve();
console.log(out.join('\n'));
