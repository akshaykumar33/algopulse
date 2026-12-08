const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const x = +data[ptr++];
  const y = +data[ptr++];
  const s = data[ptr++];
  let has0 = false, has1 = false;
  for (let i = 0; i < n; i++) {
    if (s[i] === '0') has0 = true;
    else has1 = true;
  }
  if (has0 && has1) out.push(x < y ? x : y);
  else out.push(0);
}
console.log(out.join('\n'));
