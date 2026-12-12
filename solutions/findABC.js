const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

function nextInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && input.charCodeAt(pos) > 32) {
    res = res * 10 + (input.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const f = new Int32Array(n + 1);
    for (let i = 0; i <= n; i++) f[i] = nextInt();
    let r0 = 0;
    let r1 = 0;
    let r2 = 0;
    let p = 1;
    while ((p << 1) <= n) p <<= 1;
    while (p >= 1) {
      const diff = (f[p] - f[0]) / p;
      const c = (3 - diff) / 2;
      if (r0 > r1) { const t = r0; r0 = r1; r1 = t; }
      if (r1 > r2) { const t = r1; r1 = r2; r2 = t; }
      if (r0 > r1) { const t = r0; r0 = r1; r1 = t; }
      if (c >= 1) r0 += p;
      if (c >= 2) r1 += p;
      if (c >= 3) r2 += p;
      p >>= 1;
    }
    print(r0 + ' ' + r1 + ' ' + r2);
  }
}

solve();
printAll();
