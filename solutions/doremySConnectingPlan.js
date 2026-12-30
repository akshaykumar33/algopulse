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
    const c = BigInt(input[inputIndex++]);
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = BigInt(input[inputIndex++]);
    const order = new Array(n - 1);
    for (let i = 1; i < n; i++) {
      order[i - 1] = i;
    }
    const need = new Array(n);
    for (let i = 1; i < n; i++) {
      need[i] = BigInt(i + 1) * c - a[i];
    }
    order.sort((i, j) => (need[i] < need[j] ? -1 : need[i] > need[j] ? 1 : 0));
    let cur = a[0];
    let ok = true;
    for (let k = 0; k < n - 1; k++) {
      const i = order[k];
      if (cur < need[i]) {
        ok = false;
        break;
      }
      cur += a[i];
    }
    print(ok ? 'Yes' : 'No');
  }
}

solve();
printAll();
