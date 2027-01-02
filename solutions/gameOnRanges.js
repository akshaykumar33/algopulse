const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(data[idx++], 10);

const output = [];

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const ls = new Int32Array(n);
    const rs = new Int32Array(n);
    const rangeSet = new Set();
    for (let i = 0; i < n; i++) {
      const l = nextInt();
      const r = nextInt();
      ls[i] = l;
      rs[i] = r;
      rangeSet.add(l * 1001 + r);
    }
    for (let i = 0; i < n; i++) {
      const l = ls[i];
      const r = rs[i];
      if (l === r) {
        output.push(`${l} ${r} ${l}`);
        continue;
      }
      for (let d = l; d <= r; d++) {
        const leftOk = d === l || rangeSet.has(l * 1001 + (d - 1));
        const rightOk = d === r || rangeSet.has((d + 1) * 1001 + r);
        if (leftOk && rightOk) {
          output.push(`${l} ${r} ${d}`);
          break;
        }
      }
    }
  }
}

solve();
console.log(output.join('\n'));
