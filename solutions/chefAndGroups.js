const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const s = data[ptr++];
  let ans = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '1' && (i === 0 || s[i - 1] === '0')) ans++;
  }
  out.push(ans);
}
console.log(out.join('\n'));
