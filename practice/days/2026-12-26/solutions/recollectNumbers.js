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
    const k = nextInt();
    if (k < n || k > 2 * n - 1) {
      print('NO');
      continue;
    }
    print('YES');
    const m = k - n + 1;
    const res = [];
    if (m === 1) {
      for (let i = 1; i <= n; i++) {
        res.push(i, i);
      }
    } else {
      res.push(1, 2);
      for (let i = 3; i <= m; i++) {
        res.push(i, i - 2);
      }
      res.push(m - 1, m);
      for (let i = m + 1; i <= n; i++) {
        res.push(i, i);
      }
    }
    print(res.join(' '));
  }
}

solve();
printAll();
