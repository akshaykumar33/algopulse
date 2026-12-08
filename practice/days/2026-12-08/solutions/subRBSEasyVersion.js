const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const s = data[ptr++];
  const p = s.indexOf(')');
  let cnt = 0;
  if (p !== -1) {
    for (let i = p + 1; i < n; i++) if (s[i] === '(') cnt++;
  }
  out.push(cnt >= 2 ? n - 2 : -1);
}
console.log(out.join('\n'));
