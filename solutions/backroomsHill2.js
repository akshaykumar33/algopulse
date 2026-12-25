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
    const par = new Uint8Array(n + 1);
    for (let i = 0; i < n; i++) {
      par[readInt()] = i & 1;
    }
    let l = 0;
    let r = n - 1;
    let ok = true;
    for (let v = 1; v <= n; v++) {
      const p = par[v];
      if ((l & 1) === p) {
        l++;
      } else if ((r & 1) === p) {
        r--;
      } else {
        ok = false;
        break;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
