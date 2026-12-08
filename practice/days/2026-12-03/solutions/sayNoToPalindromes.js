const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const m = parseInt(toks[ptr++], 10);
  const s = toks[ptr++];
  const perms = ['abc', 'acb', 'bac', 'bca', 'cab', 'cba'];
  const pref = Array.from({ length: 6 }, () => new Int32Array(n + 1));
  for (let p = 0; p < 6; p++) {
    const pat = perms[p];
    const arr = pref[p];
    for (let i = 0; i < n; i++) {
      arr[i + 1] = arr[i] + (s[i] !== pat[i % 3] ? 1 : 0);
    }
  }
  const out = [];
  for (let i = 0; i < m; i++) {
    const l = parseInt(toks[ptr++], 10) - 1;
    const r = parseInt(toks[ptr++], 10);
    let best = n + 1;
    for (let p = 0; p < 6; p++) {
      const c = pref[p][r] - pref[p][l];
      if (c < best) best = c;
    }
    out.push(best);
  }
  console.log(out.join('\n'));
}

solve();
