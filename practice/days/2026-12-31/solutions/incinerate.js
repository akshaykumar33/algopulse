const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let k = readInt();
    const h = new Int32Array(n);
    const p = new Int32Array(n);
    const order = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      h[i] = readInt();
      order[i] = i;
    }
    for (let i = 0; i < n; i++) {
      p[i] = readInt();
    }
    order.sort((a, b) => p[a] - p[b]);

    let dmg = k;
    let idx = 0;
    while (idx < n && k > 0) {
      const id = order[idx];
      if (h[id] <= dmg) {
        idx++;
        continue;
      }
      k -= p[id];
      if (k <= 0) break;
      dmg += k;
    }
    print(idx === n ? 'YES' : 'NO');
  }
}

solve();
printAll();
