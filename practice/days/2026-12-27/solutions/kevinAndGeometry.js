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
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    a.sort();

    let pairIdx = -1;
    for (let i = n - 1; i >= 1; i--) {
      if (a[i] === a[i - 1]) {
        pairIdx = i - 1;
        break;
      }
    }

    if (pairIdx === -1) {
      print('-1');
      continue;
    }

    const c = a[pairIdx];
    const limit = 2 * c;
    let found = false;
    let prev = -1;
    for (let i = 0; i < n; i++) {
      if (i === pairIdx || i === pairIdx + 1) continue;
      if (prev !== -1 && a[i] - prev < limit) {
        print(c + ' ' + c + ' ' + prev + ' ' + a[i]);
        found = true;
        break;
      }
      prev = a[i];
    }

    if (!found) print('-1');
  }
}

solve();
printAll();
