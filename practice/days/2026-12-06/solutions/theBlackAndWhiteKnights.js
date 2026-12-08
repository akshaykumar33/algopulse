const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = BigInt(data[ptr++]);
  const m = BigInt(data[ptr++]);
  const nm = n * m;
  let ans = nm * (nm - 1n);
  if (n >= 2n && m >= 3n) ans -= 4n * (n - 1n) * (m - 2n);
  if (n >= 3n && m >= 2n) ans -= 4n * (n - 2n) * (m - 1n);
  out.push(ans.toString());
}
console.log(out.join('\n'));
