const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const w = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
  const maxQ = new Int32Array(n);
  const minQ = new Int32Array(n);
  let maxH = 0, maxT = 0;
  let minH = 0, minT = 0;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    while (maxT > maxH && a[maxQ[maxT - 1]] <= a[i]) maxT--;
    maxQ[maxT++] = i;
    while (minT > minH && a[minQ[minT - 1]] >= a[i]) minT--;
    minQ[minT++] = i;
    if (maxQ[maxH] <= i - w) maxH++;
    if (minQ[minH] <= i - w) minH++;
    if (i >= w - 1 && a[maxQ[maxH]] - a[minQ[minH]] === w - 1) ans++;
  }
  console.log(ans);
}

solve();
