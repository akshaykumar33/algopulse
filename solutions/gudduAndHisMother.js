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
    const cnt = new Map();
    const sum = new Map();
    cnt.set(0, 1);
    sum.set(0, 0n);
    let pref = 0;
    let ans = 0n;
    for (let v = 1; v <= n; v++) {
      pref ^= readInt();
      const c = cnt.get(pref) || 0;
      const s = sum.get(pref) || 0n;
      if (c > 0) {
        ans += BigInt(c) * BigInt(v - 1) - s;
      }
      cnt.set(pref, c + 1);
      sum.set(pref, s + BigInt(v));
    }
    print(ans.toString());
  }
}

solve();
printAll();
