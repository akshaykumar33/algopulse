const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const s = readLine();
    const c0 = new Int32Array(k);
    const c1 = new Int32Array(k);
    for (let i = 0; i < n; i++) {
      const r = i % k;
      if (s.charCodeAt(i) === 49) c1[r]++;
      else c0[r]++;
    }

    let ok0 = true;
    let cost0 = 0;
    let ok1 = true;
    let cost1 = 0;

    for (let r = 0; r < k; r++) {
      const z = c0[r];
      const o = c1[r];

      if (o === 0) {
        ok1 = false;
      } else {
        cost1 += z;
      }

      if (o % 2 === 0) {
        cost0 += o >> 1;
      } else if (z > 0) {
        cost0 += 1 + ((o + 1) >> 1);
      } else {
        ok0 = false;
      }
    }

    let ans = Infinity;
    if (ok0 && cost0 < ans) ans = cost0;
    if (ok1 && cost1 < ans) ans = cost1;
    print(ans);
  }
}

solve();
printAll();
