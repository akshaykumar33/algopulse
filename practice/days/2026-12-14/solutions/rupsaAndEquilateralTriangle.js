const fs = require('fs');
const s = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = s.length;

function readInt() {
  while (ptr < len && s.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = s.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const MAXN = 5000000;
const isComp = new Uint8Array(MAXN + 1);
const ok = new Uint8Array(MAXN + 1);

for (let i = 2; i <= MAXN; i++) {
  if (!isComp[i]) {
    if (i <= 2236) {
      for (let j = i * i; j <= MAXN; j += i) {
        isComp[j] = 1;
      }
    }
    if ((i & 3) === 1) {
      for (let j = i; j <= MAXN; j += i) {
        ok[j] = 1;
      }
    }
  }
}

const output = [];

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    output.push(ok[n] ? 'YES' : 'NO');
  }
}

solve();
console.log(output.join('\n'));
