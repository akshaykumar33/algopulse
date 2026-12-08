const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  const freq = new Int32Array(26);
  for (let t = 0; t < T; t++) {
    const s = toks[ptr++];
    const k = parseInt(toks[ptr++], 10);
    const n = s.length;
    const arr = new Uint8Array(n);
    for (let i = 0; i < n; i++) arr[i] = s.charCodeAt(i) - 97;
    let ans = 0;
    for (let l = 0; l < n; l++) {
      freq.fill(0);
      let dist = 0;
      let mx = 0;
      for (let r = l; r < n; r++) {
        const c = arr[r];
        if (freq[c] === 0) dist++;
        freq[c]++;
        if (freq[c] > mx) mx = freq[c];
        if (dist >= k && dist * mx === r - l + 1) ans++;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
