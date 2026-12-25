const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);
const readStr = () => input[idx++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const s = readStr();
    let c0 = 0;
    for (let i = 0; i < n; i++) {
      if (s.charCodeAt(i) === 48) c0++;
    }
    const c1 = n - c0;
    const mx = Math.min(n, Math.max(c0, c1) + k);
    const mn = n - mx;
    const ans = 1 + (mx * (mx + 1)) / 2 + (mn * (mn + 1)) / 2;
    print(ans);
  }
}

solve();
printAll();
