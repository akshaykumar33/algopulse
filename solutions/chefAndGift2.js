const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    let mn = readInt();
    let mx = mn;
    for (let i = 1; i < n; i++) {
      const x = readInt();
      const a1 = mn + x;
      const a2 = mx + x;
      const b1 = mn - x;
      const b2 = mx - x;
      const c1 = mn * x;
      const c2 = mx * x;
      let nmn = a1;
      if (a2 < nmn) nmn = a2;
      if (b1 < nmn) nmn = b1;
      if (b2 < nmn) nmn = b2;
      if (c1 < nmn) nmn = c1;
      if (c2 < nmn) nmn = c2;
      let nmx = a1;
      if (a2 > nmx) nmx = a2;
      if (b1 > nmx) nmx = b1;
      if (b2 > nmx) nmx = b2;
      if (c1 > nmx) nmx = c1;
      if (c2 > nmx) nmx = c2;
      mn = nmn;
      mx = nmx;
    }
    print(mn);
  }
}

solve();
printAll();
