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
    const k = readInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    a.sort((x, y) => x - y);
    const mx = a[n - 1];
    let cnt = 0;
    for (let i = n - 1; i >= 0 && a[i] === mx; i--) cnt++;
    if (k < cnt) {
      print('NO');
      continue;
    }
    const cut = n - k;
    const res = new Array(n);
    let p = 0;
    for (let i = cut; i < n; i++) res[p++] = a[i];
    for (let i = cut - 1; i >= 0; i--) res[p++] = a[i];
    print('YES');
    print(res.join(' '));
  }
}

solve();
printAll();
