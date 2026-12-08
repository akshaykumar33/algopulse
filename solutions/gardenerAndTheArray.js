const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const freq = new Int32Array(200005);
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const arrs = new Array(n);
    const touched = [];
    for (let i = 0; i < n; i++) {
      const k = parseInt(toks[ptr++], 10);
      const bits = new Int32Array(k);
      for (let j = 0; j < k; j++) {
        const b = parseInt(toks[ptr++], 10);
        bits[j] = b;
        if (freq[b] === 0) touched.push(b);
        freq[b]++;
      }
      arrs[i] = bits;
    }
    let ok = false;
    for (let i = 0; i < n; i++) {
      const bits = arrs[i];
      let red = true;
      for (let j = 0; j < bits.length; j++) {
        if (freq[bits[j]] < 2) {
          red = false;
          break;
        }
      }
      if (red) {
        ok = true;
        break;
      }
    }
    for (let i = 0; i < touched.length; i++) freq[touched[i]] = 0;
    out.push(ok ? 'Yes' : 'No');
  }
  console.log(out.join('\n'));
}

solve();
