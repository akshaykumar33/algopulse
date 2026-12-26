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
    const q = nextInt();
    const prefBase = new Int32Array(n + 1);
    const prefT2 = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      const x = nextInt();
      const k = 31 - Math.clz32(x);
      const p2 = 1 << k;
      let base = k;
      let t2 = 0;
      if (x === p2) {
        base = k;
      } else if (x === p2 + 1) {
        base = k;
        t2 = 1;
      } else {
        base = k + 1;
      }
      prefBase[i] = prefBase[i - 1] + base;
      prefT2[i] = prefT2[i - 1] + t2;
    }
    for (let i = 0; i < q; i++) {
      const l = nextInt();
      const r = nextInt();
      const b = prefBase[r] - prefBase[l - 1];
      const c = prefT2[r] - prefT2[l - 1];
      print(b + (c >> 1));
    }
  }
}

solve();
printAll();
