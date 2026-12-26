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
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();

    const d = new Array(n - 1);
    for (let i = 0; i < n - 1; i++) d[i] = a[i + 1] - a[i];

    let i = 0;
    while (i < n - 1) {
      let j = i + 1;
      const par = d[i] & 1;
      while (j < n - 1 && (d[j] & 1) === par) j++;
      if (j - i > 1) {
        const seg = d.slice(i, j).sort((x, y) => x - y);
        for (let k = i; k < j; k++) d[k] = seg[k - i];
      }
      i = j;
    }

    const res = new Array(n);
    res[0] = a[0];
    for (let k = 0; k < n - 1; k++) res[k + 1] = res[k] + d[k];
    print(res.join(' '));
  }
}

solve();
printAll();
