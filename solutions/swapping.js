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
    let dp2 = 0n;
    let dp1 = BigInt(readInt());
    let prevA = dp1;

    for (let i = 2; i <= n; i++) {
      const curA = BigInt(readInt());
      const ib = BigInt(i);
      const opt1 = dp1 + curA * ib;
      const opt2 = dp2 + prevA * ib + curA * (ib - 1n);
      const cur = opt1 > opt2 ? opt1 : opt2;
      dp2 = dp1;
      dp1 = cur;
      prevA = curA;
    }

    out[t] = dp1.toString();
  }
  console.log(out.join('\n'));
}

solve();
