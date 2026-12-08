const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  ptr++;
  const m = parseInt(toks[ptr++], 10);
  const k = parseInt(toks[ptr++], 10);
  const d = new Int32Array(m);
  for (let i = 0; i < m; i++) d[i] = parseInt(toks[ptr++], 10);
  const h = new Int32Array(k);
  for (let i = 0; i < k; i++) h[i] = parseInt(toks[ptr++], 10);
  let minHit = 1e9;
  const hits = new Int32Array(m);
  for (let i = 0; i < m; i++) {
    let c = 0;
    for (let j = 0; j < k; j++) if (h[j] % d[i] === 0) c++;
    hits[i] = c;
    if (c < minHit) minHit = c;
  }
  const ans = [];
  for (let i = 0; i < m; i++) if (hits[i] === minHit) ans.push(i + 1);
  console.log(ans.length + '\n' + ans.join(' '));
}

solve();
