const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let prev = +data[ptr++];
  let ans = 0;
  for (let i = 1; i < n; i++) {
    const cur = +data[ptr++];
    ans += Math.abs(cur - prev) - 1;
    prev = cur;
  }
  out.push(ans);
}
console.log(out.join('\n'));
