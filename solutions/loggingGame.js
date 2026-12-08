const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
const MAX = 250;
const gPt = new Int32Array(MAX + 1);
const gOp = new Int32Array(MAX + 1);
const seen = new Uint8Array(64);
for (let n = 2; n <= MAX; n++) {
  seen.fill(0);
  for (let a = 1; a <= n - 1; a++) seen[gPt[a] ^ gPt[n - a]] = 1;
  for (let a = 1; a <= n - 2; a++) seen[gOp[a] ^ gOp[n - 1 - a]] = 1;
  let m = 0;
  while (seen[m]) m++;
  gPt[n] = m;
  seen.fill(0);
  for (let a = 1; a <= n - 1; a++) seen[gPt[a] ^ gOp[n - a]] = 1;
  for (let a = 1; a <= n - 1; a++) seen[gOp[a] ^ gOp[n - a]] = 1;
  for (let a = 1; a <= n - 2; a++) seen[gOp[a] ^ gOp[n - 1 - a]] = 1;
  m = 0;
  while (seen[m]) m++;
  gOp[n] = m;
}
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let x = 0;
  for (let i = 0; i < n; i++) x ^= gPt[+data[ptr++]];
  out.push(x !== 0 ? 'Alice' : 'Bob');
}
console.log(out.join('\n'));
