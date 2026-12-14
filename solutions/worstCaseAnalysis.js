const fs = require('fs');
const s = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = s.length;

function readInt() {
  while (ptr < len && s.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = s.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const output = [];

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const m = readInt();
    const q1 = new Int32Array(m);
    for (let i = 0; i < m; i++) q1[i] = readInt();
    q1.sort();
    const q2 = new Float64Array(m);
    let i1 = 0;
    let i2 = 0;
    let len2 = 0;
    let ans = 0n;
    for (let step = 0; step < m - 1; step++) {
      let a;
      if (i1 < m && (i2 >= len2 || q1[i1] <= q2[i2])) {
        a = q1[i1++];
      } else {
        a = q2[i2++];
      }
      let b;
      if (i1 < m && (i2 >= len2 || q1[i1] <= q2[i2])) {
        b = q1[i1++];
      } else {
        b = q2[i2++];
      }
      const sum = a + b;
      q2[len2++] = sum;
      ans += BigInt(sum - 1);
    }
    output.push(ans.toString());
  }
}

solve();
console.log(output.join('\n'));
