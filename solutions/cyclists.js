const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const p = readInt() - 1;
    const m = readInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    const winCost = a[p];
    let first = winCost;
    if (p >= k) {
      const pre = a.slice(0, p).sort((x, y) => x - y);
      const need = p - k + 1;
      for (let i = 0; i < need; i++) first += pre[i];
    }
    if (m < first) {
      print(0);
      continue;
    }
    const others = [];
    for (let i = 0; i < n; i++) {
      if (i !== p) others.push(a[i]);
    }
    others.sort((x, y) => x - y);
    let cycle = winCost;
    const needCycle = n - k;
    for (let i = 0; i < needCycle; i++) cycle += others[i];
    const ans = 1 + Math.floor((m - first) / cycle);
    print(ans);
  }
}

solve();
printAll();
