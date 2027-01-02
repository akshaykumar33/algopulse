const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let pos = 0;
const nextInt = () => Number(data[pos++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const ans = new Int32Array(n + 1);
    const last = new Int32Array(n + 1).fill(-1);
    for (let i = 0; i < n; i++) {
      const c = nextInt();
      const p = i & 1;
      if (last[c] !== p) {
        ans[c]++;
        last[c] = p;
      }
    }
    const res = new Array(n);
    for (let i = 1; i <= n; i++) res[i - 1] = ans[i];
    print(res.join(' '));
  }
}

solve();
printAll();
