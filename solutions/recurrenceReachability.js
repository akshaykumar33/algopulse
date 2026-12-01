const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').split(/\s+/).filter(Boolean);
let idx = 0;
const next = () => input[idx++];
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!input.length) return;
  const T = parseInt(next(), 10);
  for (let t = 0; t < T; t++) {
    const n = BigInt(next());
    const m = BigInt(next());
    if (n < 2n) { print(-1); continue; }
    if (m < n) { print(`${m} ${m + 1n}`); continue; }
    if (m === n) { print(`${m - 1n} ${m}`); continue; }
    let res = '-1';
    for (let p = 3n; p < m; p = p * 2n + 1n) {
      const den = p - 1n;
      let dLo = (m - n + den - 1n) / den;
      if (dLo < 1n) dLo = 1n;
      let dHi = (m - 1n) / p;
      if (n - 1n < dHi) dHi = n - 1n;
      if (dLo <= dHi) {
        const x = m - dLo * p;
        res = `${x} ${x + dLo}`;
        break;
      }
    }
    print(res);
  }
}

solve();
printAll();
