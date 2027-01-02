const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

function isPrime(x) {
  if (x < 2) return false;
  for (let d = 2; d * d <= x; d++) {
    if (x % d === 0) return false;
  }
  return true;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    let p = 2;
    while (p * p < n || !isPrime(p)) p++;
    const p2 = p * p;
    const rowA = new Int32Array(n);
    const rowB = new Int32Array(n);
    const colX = new Int32Array(n);
    const colY = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      rowA[i] = (i / p) | 0;
      rowB[i] = i % p;
      colX[i] = (i / p) | 0;
      colY[i] = i % p;
    }
    const lineBuf = new Uint8Array(n);
    let cnt = 0;
    for (let r = 0; r < n; r++) {
      const a = rowA[r];
      const b = rowB[r];
      for (let c = 0; c < n; c++) {
        if ((a * colX[c] + b) % p === colY[c]) {
          lineBuf[c] = 79;
          cnt++;
        } else {
          lineBuf[c] = 46;
        }
      }
      out.push(String.fromCharCode.apply(null, lineBuf));
    }
  }
}

solve();
console.log(out.join('\n'));
