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
    const k = readInt();
    const target = k ^ n;
    if (n === 1) {
      if (target === 0) {
        print('YES');
        print('0');
      } else {
        print('NO');
      }
      continue;
    }
    const b = 32 - Math.clz32(n - 1);
    const maxXor = (1 << b) - 1;
    if (target > maxXor) {
      print('NO');
      continue;
    }
    const res = new Int32Array(n);
    let p = 0;
    if (target === 0) {
      for (let i = 1; i < n; i++) res[p++] = i;
      res[p++] = 0;
    } else if (target <= n - 1) {
      for (let i = 1; i < n; i++) {
        if (i !== target) res[p++] = i;
      }
      res[p++] = 0;
      res[p++] = target;
    } else {
      const x = 1 << (b - 1);
      const y = target ^ x;
      for (let i = 1; i < n; i++) {
        if (i !== x && i !== y) res[p++] = i;
      }
      res[p++] = 0;
      res[p++] = y;
      res[p++] = x;
    }
    print('YES');
    print(res.join(' '));
  }
}

solve();
printAll();
