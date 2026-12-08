const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  let r1 = 0;
  for (let i = 0; i < n; i++) {
    const x = parseInt(toks[ptr++], 10);
    if (x > r1) r1 = x;
  }
  const m = parseInt(toks[ptr++], 10);
  let p1 = 0;
  for (let i = 0; i < m; i++) {
    const y = parseInt(toks[ptr++], 10);
    if (y > p1) p1 = y;
  }
  const k = parseInt(toks[ptr++], 10);
  let p2 = 1e9;
  for (let i = 0; i < k; i++) {
    const z = parseInt(toks[ptr++], 10);
    if (z < p2) p2 = z;
  }
  const A = parseInt(toks[ptr++], 10);
  const B = parseInt(toks[ptr++], 10);
  const r2 = r1 * Math.sqrt((B * p1) / (A * p2 + B * p1));
  console.log(r2.toFixed(12));
}

solve();
