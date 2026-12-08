const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let k = +data[ptr++];
  let res = '';
  for (let i = 0; i < n; i++) {
    const a = +data[ptr++];
    if (a <= k) { k -= a; res += '1'; }
    else res += '0';
  }
  out.push(res);
}
console.log(out.join('\n'));
