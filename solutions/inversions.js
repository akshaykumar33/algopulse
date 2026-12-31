const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readNum = () => Number(data[ptr++]);

const BASE = 1073741824;

function isSubmask(a, b) {
  const ah = Math.floor(a / BASE);
  const al = a - ah * BASE;
  const bh = Math.floor(b / BASE);
  const bl = b - bh * BASE;
  return ((ah & bh) === bh) && ((al & bl) === bl);
}

const output = [];

function solve() {
  const T = readNum();
  for (let tc = 0; tc < T; tc++) {
    const N = readNum();
    const K = readNum();
    if (N === 0) {
      output.push(K === 0 ? 1 : 0);
      continue;
    }
    const base = N + K - 1;
    let ans = isSubmask(base, K) ? 1 : 0;
    for (let j = 1; ; j++) {
      const p1 = (j * (3 * j - 1)) / 2;
      if (p1 > K) break;
      if (isSubmask(base - p1, K - p1)) ans ^= 1;
      const p2 = p1 + j;
      if (p2 <= K) {
        if (isSubmask(base - p2, K - p2)) ans ^= 1;
      }
    }
    output.push(ans);
  }
  console.log(output.join('\n'));
}

solve();
