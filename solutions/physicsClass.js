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
    const f = readInt();
    const freq = new Map();
    let maxH = 0;
    for (let i = 0; i < n; i++) {
      const h = readInt();
      if (h > maxH) maxH = h;
      freq.set(h, (freq.get(h) || 0) + 1);
    }
    const limit = Math.floor(maxH / f);
    let ans = 0;
    for (const [h, c] of freq) {
      ans += (c * (c - 1)) / 2;
      let x = h;
      while (x <= limit) {
        x *= f;
        const c2 = freq.get(x);
        if (c2) ans += c * c2;
      }
    }
    print(ans);
  }
}

solve();
printAll();
