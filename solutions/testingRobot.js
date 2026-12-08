const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let x = +data[ptr++];
  const s = data[ptr++];
  let mn = x, mx = x;
  for (let i = 0; i < n; i++) {
    if (s[i] === 'L') x--;
    else x++;
    if (x < mn) mn = x;
    if (x > mx) mx = x;
  }
  out.push(mx - mn + 1);
}
console.log(out.join('\n'));
