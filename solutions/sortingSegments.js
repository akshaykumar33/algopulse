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

function solve() {
  const T = nextInt();
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const k = nextInt();
    const p = new Int32Array(n + 1);
    let L = n + 1;
    let R = 0;
    for (let i = 1; i <= n; i++) {
      p[i] = nextInt();
      if (p[i] !== i) {
        if (i < L) L = i;
        if (i > R) R = i;
      }
    }
    if (L > R) {
      out.push('0');
      continue;
    }
    if (R - L + 1 <= k) {
      out.push('1');
      continue;
    }
    const leftEnd = R - k;
    const rightStart = L + k;
    let ok1 = true;
    for (let i = rightStart; i <= R; i++) {
      if (p[i] <= leftEnd) {
        ok1 = false;
        break;
      }
    }
    let ok2 = true;
    for (let i = L; i <= leftEnd; i++) {
      if (p[i] >= rightStart) {
        ok2 = false;
        break;
      }
    }
    if (ok1 || ok2) {
      out.push('2');
    } else {
      out.push('3');
    }
  }
  console.log(out.join('\n'));
}

solve();
