const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readNum = () => Number(tokens[ptr++]);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const d = new Float64Array(2 * n);
    for (let i = 0; i < 2 * n; i++) d[i] = readNum();
    d.sort();
    let ok = true;
    for (let i = 0; i < n; i++) {
      const v = d[2 * i];
      if (v !== d[2 * i + 1] || v % 2 !== 0 || (i > 0 && v === d[2 * i - 2])) {
        ok = false;
        break;
      }
    }
    if (ok) {
      let sum = 0;
      let prev = Infinity;
      for (let k = n; k >= 1; k--) {
        const rem = d[2 * (k - 1)] - 2 * sum;
        if (rem <= 0 || rem % (2 * k) !== 0) {
          ok = false;
          break;
        }
        const vk = rem / (2 * k);
        if (vk >= prev) {
          ok = false;
          break;
        }
        prev = vk;
        sum += vk;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
