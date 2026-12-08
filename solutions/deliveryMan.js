const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const x = parseInt(toks[ptr++], 10);
  const y = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  const b = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
  for (let i = 0; i < n; i++) b[i] = parseInt(toks[ptr++], 10);
  const diff = new Int32Array(n);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += b[i];
    diff[i] = a[i] - b[i];
  }
  diff.sort();
  let best = -1e15;
  const lo = Math.max(0, n - y);
  const hi = Math.min(n, x);
  let cur = sum;
  for (let i = 0; i < lo; i++) cur += diff[n - 1 - i];
  best = cur;
  for (let take = lo + 1; take <= hi; take++) {
    cur += diff[n - take];
    if (cur > best) best = cur;
  }
  console.log(best);
}

solve();
