const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const s = data[ptr++];
  const u = data[ptr++];
  let score = 0;
  for (let i = 0; i < n; i++) {
    if (u[i] === 'N') continue;
    if (u[i] === s[i]) score++;
    else i++;
  }
  out.push(score);
}
console.log(out.join('\n'));
