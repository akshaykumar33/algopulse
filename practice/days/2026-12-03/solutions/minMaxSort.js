const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const pos = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      pos[parseInt(toks[ptr++], 10)] = i;
    }
    let k = Math.floor(n / 2);
    while (k > 0 && pos[k] < pos[k + 1] && pos[n - k] < pos[n - k + 1]) {
      k--;
    }
    out.push(k);
  }
  console.log(out.join('\n'));
}

solve();
