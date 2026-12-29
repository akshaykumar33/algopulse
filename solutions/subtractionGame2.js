const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    let dp = new Map();
    for (let i = 0; i < n; i++) {
      const x = readInt();
      const next = new Map(dp);
      next.set(x, (next.get(x) || 0n) + 1n);
      for (const [g, cnt] of dp.entries()) {
        const ng = gcd(g, x);
        next.set(ng, (next.get(ng) || 0n) + cnt);
      }
      dp = next;
    }
    print((dp.get(1) || 0n).toString());
  }
}

solve();
printAll();
