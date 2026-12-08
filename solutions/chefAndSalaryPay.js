const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const x = +data[ptr++];
  const y = +data[ptr++];
  const s = data[ptr++];
  let ones = 0;
  let cur = 0;
  let mx = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '1') {
      ones++;
      cur++;
      if (cur > mx) mx = cur;
    } else {
      cur = 0;
    }
  }
  out.push(ones * x + mx * y);
}
console.log(out.join('\n'));
