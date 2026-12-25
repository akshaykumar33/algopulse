const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a0 = BigInt(readInt());
    let mn = a0;
    let mx = a0;
    let ans = a0;
    for (let i = 1; i < n; i++) {
      const v = BigInt(readInt());
      const c1 = v - mn;
      const c2 = v;
      const c3 = v + mx;
      if (c1 > ans) ans = c1;
      if (c2 > ans) ans = c2;
      if (c3 > ans) ans = c3;
      const nmn1 = v;
      const nmn2 = mn + v;
      const nmn3 = 2n * mn + v;
      let nmn = nmn1;
      if (nmn2 < nmn) nmn = nmn2;
      if (nmn3 < nmn) nmn = nmn3;
      const nmx1 = v;
      const nmx2 = mx + v;
      const nmx3 = 2n * mx + v;
      let nmx = nmx1;
      if (nmx2 > nmx) nmx = nmx2;
      if (nmx3 > nmx) nmx = nmx3;
      mn = nmn;
      mx = nmx;
    }
    print(ans.toString());
  }
}

solve();
printAll();
