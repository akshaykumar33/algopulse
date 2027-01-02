const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray();
    if (n % 2 === 1) {
      print('NO');
      continue;
    }
    a.sort((x, y) => x - y);
    const half = n >> 1;
    const b = new Array(n);
    for (let i = 0; i < half; i++) {
      b[i * 2] = a[i];
      b[i * 2 + 1] = a[i + half];
    }
    let ok = true;
    for (let i = 0; i < n; i++) {
      const prev = b[(i - 1 + n) % n];
      const next = b[(i + 1) % n];
      const cur = b[i];
      if (!((prev < cur && cur > next) || (prev > cur && cur < next))) {
        ok = false;
        break;
      }
    }
    if (ok) {
      print('YES');
      print(b.join(' '));
    } else {
      print('NO');
    }
  }
}

solve();
printAll();
