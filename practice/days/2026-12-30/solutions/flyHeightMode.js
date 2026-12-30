'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!data[0]) return;
  const n = readInt();
  const h = new Int32Array(n);
  for (let i = 0; i < n; i++) h[i] = readInt();

  if (n <= 1) {
    print(1);
    return;
  }

  const m = n - 1;
  const ev = new Float64Array(m * 2);
  let k = 0;
  for (let i = 0; i < m; i++) {
    let a = h[i];
    let b = h[i + 1];
    if (a > b) {
      const tmp = a;
      a = b;
      b = tmp;
    }
    ev[k++] = a * 2 + 1;
    ev[k++] = b * 2;
  }
  ev.sort();

  let cur = 0;
  let ans = 0;
  for (let i = 0; i < k; i++) {
    const v = ev[i];
    if (v % 2 === 1) {
      cur++;
      if (cur > ans) ans = cur;
    } else {
      cur--;
    }
  }
  print(ans);
}

solve();
printAll();
