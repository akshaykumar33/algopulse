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
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    if (n > 4) {
      out.push('NO');
    } else {
      out.push('YES');
      if (n >= 1) out.push(a[0] + ' 0');
      if (n >= 2) out.push('0 ' + a[1]);
      if (n >= 3) out.push((-a[2]) + ' 0');
      if (n >= 4) out.push('0 ' + (-a[3]));
    }
  }
  console.log(out.join('\n'));
}

solve();
