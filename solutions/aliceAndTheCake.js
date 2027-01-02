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
    let sum = 0;
    const freq = new Map();
    for (let i = 0; i < n; i++) {
      const v = a[i];
      sum += v;
      freq.set(v, (freq.get(v) || 0) + 1);
    }
    const stack = [sum];
    let cuts = n - 1;
    let ok = true;
    while (stack.length > 0) {
      const w = stack.pop();
      const cnt = freq.get(w);
      if (cnt) {
        if (cnt === 1) freq.delete(w);
        else freq.set(w, cnt - 1);
        continue;
      }
      if (w === 1 || cuts === 0) {
        ok = false;
        break;
      }
      const lo = Math.floor(w / 2);
      const hi = w - lo;
      stack.push(lo);
      stack.push(hi);
      cuts--;
    }
    print(ok && freq.size === 0 ? 'YES' : 'NO');
  }
}

solve();
printAll();
