const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readInt = () => parseInt(tokens[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => {
  if (output.length > 0) console.log(output.join('\n'));
};

function solve() {
  if (tokens.length === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    readInt();
    const k = readInt();
    const q = readInt();
    const a = new Int32Array(k + 1);
    const b = new Int32Array(k + 1);
    a[0] = 0;
    b[0] = 0;
    for (let i = 1; i <= k; i++) a[i] = readInt();
    for (let i = 1; i <= k; i++) b[i] = readInt();
    const res = [];
    for (let qi = 0; qi < q; qi++) {
      const d = readInt();
      let lo = 0;
      let hi = k;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (a[mid] <= d) lo = mid;
        else hi = mid - 1;
      }
      if (a[lo] === d) {
        res.push(b[lo]);
      } else {
        const num = BigInt(d - a[lo]) * BigInt(b[lo + 1] - b[lo]);
        const den = BigInt(a[lo + 1] - a[lo]);
        res.push(BigInt(b[lo]) + num / den);
      }
    }
    print(res.join(' '));
  }
}

solve();
printAll();
