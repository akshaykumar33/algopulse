const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);

  const suffR = new Int32Array(n);
  let mx = 0;
  for (let i = n - 1; i >= 0; i--) {
    suffR[i] = mx;
    const v = a[i] + i;
    if (v > mx) mx = v;
  }

  let prefL = 0;
  let ans = 2147483647;
  for (let i = 0; i < n; i++) {
    let cur = a[i];
    if (prefL > cur) cur = prefL;
    if (suffR[i] > cur) cur = suffR[i];
    if (cur < ans) ans = cur;
    const v = a[i] + (n - 1 - i);
    if (v > prefL) prefL = v;
  }
  console.log(ans);
}

solve();
