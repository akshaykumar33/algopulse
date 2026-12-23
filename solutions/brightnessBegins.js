const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

function isqrt(n) {
  let r = BigInt(Math.floor(Math.sqrt(Number(n))));
  while ((r + 1n) * (r + 1n) <= n) r++;
  while (r * r > n) r--;
  return r;
}

for (let tc = 0; tc < t; tc++) {
  const k = BigInt(data[ptr++]);
  const r = isqrt(k);
  const n = k <= r * r + r ? k + r : k + r + 1n;
  out.push(n.toString());
}

console.log(out.join('\n'));
