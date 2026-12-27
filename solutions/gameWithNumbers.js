const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function readInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const a = new Int32Array(n);
    const d = new Int32Array(n);
    const idx = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      a[i] = readInt();
      idx[i] = i;
    }
    let total = 0;
    for (let i = 0; i < n; i++) {
      d[i] = readInt();
      total += d[i];
    }
    let l = 0;
    let r = total;
    for (let i = 0; i < k; i++) {
      const b = readInt();
      if ((i & 1) === 0) {
        l = r - b;
      } else {
        r = l + b;
      }
    }
    idx.sort((i, j) => a[i] - a[j]);
    let cur = 0;
    let ans = 0n;
    for (let j = 0; j < n; j++) {
      const i = idx[j];
      const next = cur + d[i];
      const lo = cur > l ? cur : l;
      const hi = next < r ? next : r;
      if (hi > lo) {
        ans += BigInt(hi - lo) * BigInt(a[i]);
      }
      cur = next;
      if (cur >= r) break;
    }
    print(ans.toString());
  }
}

solve();
printAll();
