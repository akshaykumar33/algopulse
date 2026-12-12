const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function next() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  if (pos >= len) return '';
  const start = pos;
  while (pos < len && buf.charCodeAt(pos) > 32) pos++;
  return buf.slice(start, pos);
}

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const a = next();
    const b = next();
    let s = 0;
    for (let i = 0; i < n; i++) {
      let d = b.charCodeAt(i) - a.charCodeAt(i);
      if (d < 0) d += 26;
      s += d;
    }
    const r = s % 26;
    print(r < 26 - r ? r : 26 - r);
  }
}

solve();
printAll();
