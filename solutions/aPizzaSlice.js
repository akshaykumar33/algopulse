const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let num = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    pos++;
  }
  return num;
}

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const T = readInt();
  const out = new Array(T);
  for (let i = 0; i < T; i++) {
    const n = readInt();
    const t = readInt();
    const x = readInt();
    const y = readInt();
    const z = readInt();
    const d = 2 * n + 1;
    let m;
    if (t === 1) {
      if (x === z) {
        m = z;
      } else {
        m = d - z;
      }
    } else if (t === 3) {
      if (x === z) {
        m = x;
      } else {
        m = d - x;
      }
    } else {
      m = d - 2 * y;
    }
    const g = gcd(m, d);
    out[i] = (m / g) + ' ' + (d / g);
  }
  console.log(out.join('\n'));
}

solve();
