const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const out = [];

function isqrt(n) {
  if (n < 2n) return n;
  let x = BigInt(Math.floor(Math.sqrt(Number(n))));
  while ((x + 1n) * (x + 1n) <= n) x++;
  while (x * x > n) x--;
  return x;
}

function solve() {
  const T = Number(tokens[idx++]);
  for (let t = 0; t < T; t++) {
    const n = BigInt(tokens[idx++]);
    if (n === 1n) {
      out.push('0');
    } else if ((n & 1n) === 1n) {
      out.push('1');
    } else {
      const r = isqrt(n);
      if (r * r === n) {
        out.push('1');
      } else {
        let tmp = n;
        let cnt = 0;
        while ((tmp & 1n) === 0n) {
          tmp >>= 1n;
          cnt++;
        }
        out.push((cnt & 1) === 1 ? '-1' : '2');
      }
    }
  }
}

solve();
console.log(out.join('\n'));
