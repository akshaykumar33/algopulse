const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8');
const len = data.length;
let pos = 0;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

function solve() {
  const t = readInt();
  const qa = new Int32Array(t);
  const qb = new Int32Array(t);
  let maxA = 2;
  for (let i = 0; i < t; i++) {
    const a = readInt();
    const b = readInt();
    qa[i] = a;
    qb[i] = b;
    if (a > maxA) maxA = a;
  }
  const spf = new Int32Array(maxA + 1);
  const omega = new Int32Array(maxA + 1);
  for (let i = 2; i * i <= maxA; i++) {
    if (spf[i] === 0) {
      for (let j = i * i; j <= maxA; j += i) {
        if (spf[j] === 0) spf[j] = i;
      }
    }
  }
  for (let i = 2; i <= maxA; i++) {
    omega[i] = spf[i] === 0 ? 1 : omega[(i / spf[i]) | 0] + 1;
  }
  for (let i = 2; i <= maxA; i++) {
    omega[i] += omega[i - 1];
  }
  const out = new Array(t);
  for (let i = 0; i < t; i++) {
    out[i] = omega[qa[i]] - omega[qb[i]];
  }
  console.log(out.join('\n'));
}

solve();
