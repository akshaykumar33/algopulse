const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const k = nextInt() - 1;
    const h = new Array(n);
    for (let i = 0; i < n; i++) h[i] = nextInt();
    const start = h[k];
    h.sort((a, b) => a - b);
    let ok = true;
    let prev = start;
    for (let i = 0; i < n; i++) {
      if (h[i] <= start) continue;
      if (h[i] - prev > start) {
        ok = false;
        break;
      }
      prev = h[i];
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
