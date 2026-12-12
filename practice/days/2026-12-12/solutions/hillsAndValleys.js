const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    const hv = (i) => {
      if (i <= 0 || i >= n - 1) return 0;
      if ((a[i] > a[i - 1] && a[i] > a[i + 1]) || (a[i] < a[i - 1] && a[i] < a[i + 1])) {
        return 1;
      }
      return 0;
    };
    let base = 0;
    for (let i = 1; i < n - 1; i++) base += hv(i);
    let best = base;
    for (let i = 0; i < n; i++) {
      const orig = a[i];
      const before = hv(i - 1) + hv(i) + hv(i + 1);
      if (i > 0) {
        a[i] = a[i - 1];
        const cur = base - before + hv(i - 1) + hv(i) + hv(i + 1);
        if (cur < best) best = cur;
      }
      if (i + 1 < n) {
        a[i] = a[i + 1];
        const cur = base - before + hv(i - 1) + hv(i) + hv(i + 1);
        if (cur < best) best = cur;
      }
      a[i] = orig;
    }
    print(best);
  }
}

solve();
printAll();
