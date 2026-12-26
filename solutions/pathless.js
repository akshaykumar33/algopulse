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
    const s = nextInt();
    const a = new Array(n);
    let sum = 0;
    let c0 = 0, c1 = 0, c2 = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      a[i] = v;
      sum += v;
      if (v === 0) c0++;
      else if (v === 1) c1++;
      else c2++;
    }
    if (s < sum) {
      print(a.join(' '));
    } else if (s === sum + 1) {
      const res = [];
      for (let i = 0; i < c0; i++) res.push(0);
      for (let i = 0; i < c2; i++) res.push(2);
      for (let i = 0; i < c1; i++) res.push(1);
      print(res.join(' '));
    } else {
      print(-1);
    }
  }
}

solve();
printAll();
