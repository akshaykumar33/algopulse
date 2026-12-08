const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let mask = 0;
  for (let i = 0; i < n; i++) mask ^= parseInt(data[ptr++], 2);
  let ans = 0;
  while (mask > 0) {
    ans += mask & 1;
    mask >>= 1;
  }
  out.push(ans);
}
console.log(out.join('\n'));
