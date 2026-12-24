const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const nextBigInt = () => BigInt(data[idx++]);
const out = [];

const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const arr = new Array(n);
  for (let i = 0; i < n; i++) arr[i] = nextBigInt();
  let k = 2n;
  for (let b = 0; b < 60; b++) {
    const first = arr[0] % k;
    let diff = false;
    for (let i = 1; i < n; i++) {
      if (arr[i] % k !== first) {
        diff = true;
        break;
      }
    }
    if (diff) break;
    k <<= 1n;
  }
  out.push(k.toString());
}

console.log(out.join('\n'));
