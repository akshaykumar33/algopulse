const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (toks.length < 2) return;
  const t = toks[0];
  const s = toks[1];
  const need = new Int32Array(10);
  const have = new Int32Array(10);
  const norm = (c) => {
    let d = c.charCodeAt(0) - 48;
    if (d === 9) d = 6;
    if (d === 5) d = 2;
    return d;
  };
  for (let i = 0; i < t.length; i++) need[norm(t[i])]++;
  for (let i = 0; i < s.length; i++) have[norm(s[i])]++;
  let ans = 1e9;
  for (let d = 0; d < 10; d++) {
    if (need[d] > 0) {
      const k = Math.floor(have[d] / need[d]);
      if (k < ans) ans = k;
    }
  }
  console.log(ans);
}

solve();
