const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const k = +data[ptr++];
  let sum = 0;
  let mx = 0;
  for (let i = 0; i < n; i++) {
    const x = +data[ptr++];
    sum += x;
    if (x > mx) mx = x;
  }
  if (sum % k === 0 && mx <= Math.floor(sum / k)) out.push('YES');
  else out.push('NO');
}
console.log(out.join('\n'));
