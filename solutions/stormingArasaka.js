const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const T = Number(data[ptr++]);
  const ns = new Int32Array(T);
  let maxN = 2;
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
    ns[t] = n;
    if (n > maxN) maxN = n;
  }
  const spf = new Int32Array(maxN + 1);
  for (let i = 2; i <= maxN; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      if (i * i <= maxN) {
        for (let j = i * i; j <= maxN; j += i) {
          if (spf[j] === 0) spf[j] = i;
        }
      }
    }
  }
  const out = new Array(T);
  for (let t = 0; t < T; t++) {
    let x = ns[t];
    let bigO = 0;
    let smallO = 0;
    while (x > 1) {
      const p = spf[x];
      smallO++;
      while (x % p === 0) {
        x = (x / p) | 0;
        bigO++;
      }
    }
    out[t] = bigO + smallO - 1;
  }
  console.log(out.join('\n'));
}

solve();
