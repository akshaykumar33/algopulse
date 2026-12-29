const fs = require('fs');
const buf = fs.readFileSync(0);
let idx = 0;
const len = buf.length;

function readInt() {
  while (idx < len && buf[idx] <= 32) idx++;
  let val = 0;
  while (idx < len && buf[idx] > 32) {
    val = val * 10 + (buf[idx] - 48);
    idx++;
  }
  return val;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    let a = readInt();
    let b = readInt();
    let c = readInt();
    if ((a + c) & 1) {
      print('NO');
      continue;
    }
    if (a > 8) a = 8 + (a & 1);
    if (b > 8) b = 8 + (b & 1);
    if (c > 8) c = 8 + (c & 1);
    const half = (a + 2 * b + 3 * c) / 2;
    let ok = false;
    for (let i = 0; i <= c && !ok; i++) {
      const rem1 = half - 3 * i;
      if (rem1 < 0) break;
      for (let j = 0; j <= b && !ok; j++) {
        const rem2 = rem1 - 2 * j;
        if (rem2 < 0) break;
        if (rem2 <= a) ok = true;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
