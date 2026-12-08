const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let cur = +data[ptr++];
  let mx = cur;
  for (let i = 0; i < n; i++) {
    cur += +data[ptr++];
    if (cur > mx) mx = cur;
  }
  out.push(mx);
}
console.log(out.join('\n'));
