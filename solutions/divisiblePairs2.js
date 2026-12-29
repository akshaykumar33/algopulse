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
    const x = readInt();
    const y = readInt();
    const map = new Map();
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const a = readInt();
      const rx = a % x;
      const ry = a % y;
      const needX = rx === 0 ? 0 : x - rx;
      let inner = map.get(needX);
      if (inner !== undefined) {
        ans += inner.get(ry) || 0;
      }
      inner = map.get(rx);
      if (inner === undefined) {
        inner = new Map();
        map.set(rx, inner);
      }
      inner.set(ry, (inner.get(ry) || 0) + 1);
    }
    print(ans);
  }
}

solve();
printAll();
