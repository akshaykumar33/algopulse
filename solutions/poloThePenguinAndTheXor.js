const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < len && buf[pos] > 32) {
    res = res * 10 + (buf[pos++] - 48);
  }
  return res;
}

const output = [];

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = nextInt();
    let ans = 0n;
    for (let b = 0; b < 30; b++) {
      let c0 = 1;
      let c1 = 0;
      let p = 0;
      let pairs = 0;
      for (let i = 0; i < n; i++) {
        p ^= (arr[i] >>> b) & 1;
        if (p) {
          pairs += c0;
          c1++;
        } else {
          pairs += c1;
          c0++;
        }
      }
      if (pairs > 0) {
        ans += BigInt(pairs) * (1n << BigInt(b));
      }
    }
    output.push(ans.toString());
  }
  console.log(output.join('\n'));
}

solve();
