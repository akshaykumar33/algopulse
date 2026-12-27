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
  const cnt = new Int32Array(1 << 20);
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    let x = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      a[i] = v;
      x ^= v;
    }
    for (let i = 0; i < n; i++) {
      const v = readInt();
      b[i] = v;
      x ^= v;
      cnt[v]++;
    }
    const c = new Int32Array(n);
    let ok = true;
    for (let i = 0; i < n; i++) {
      const target = a[i] ^ x;
      c[i] = target;
      if (cnt[target] === 0) {
        ok = false;
        break;
      }
      cnt[target]--;
    }
    for (let i = 0; i < n; i++) {
      cnt[b[i]] = 0;
    }
    if (!ok) {
      print('-1');
    } else {
      print(c.join(' '));
    }
  }
}

solve();
printAll();
