const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (toks.length < 2) return;
  const s = toks[0];
  const p = toks[1];
  const n = s.length;
  const m = p.length;
  if (m > n) {
    console.log(0);
    return;
  }
  const req = new Int32Array(26);
  const win = new Int32Array(26);
  for (let i = 0; i < m; i++) req[p.charCodeAt(i) - 97]++;
  let bad = 0;
  const add = (ch, delta) => {
    if (ch === '?') return;
    const c = ch.charCodeAt(0) - 97;
    if (win[c] > req[c]) bad--;
    win[c] += delta;
    if (win[c] > req[c]) bad++;
  };
  for (let i = 0; i < m; i++) add(s[i], 1);
  let ans = bad === 0 ? 1 : 0;
  for (let i = m; i < n; i++) {
    add(s[i], 1);
    add(s[i - m], -1);
    if (bad === 0) ans++;
  }
  console.log(ans);
}

solve();
