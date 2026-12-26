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

function solve() {
  const T = readInt();
  const out = new Array(T);
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let k = readInt();
    let ans = 0;
    while (k > 0) {
      if (k <= n) {
        ans += k;
        break;
      }
      const use = (k & 1) === (n & 1) ? n : n - 1;
      ans += use;
      k = (k - use) / 2;
    }
    out[t] = ans;
  }
  console.log(out.join('\n'));
}

solve();
