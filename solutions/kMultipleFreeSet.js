const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const k = parseInt(toks[ptr++], 10);
  const arr = new Int32Array(n);
  for (let i = 0; i < n; i++) arr[i] = parseInt(toks[ptr++], 10);
  if (k === 1) {
    console.log(n);
    return;
  }
  arr.sort();
  const s = new Set();
  for (let i = 0; i < n; i++) {
    const x = arr[i];
    if (x % k !== 0 || !s.has(x / k)) s.add(x);
  }
  console.log(s.size);
}

solve();
