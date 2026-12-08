const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const s = data[ptr++];
  const n = s.length;
  let compLen = 0;
  let i = 0;
  while (i < n) {
    let j = i;
    while (j < n && s[j] === s[i]) j++;
    compLen += 1 + String(j - i).length;
    i = j;
  }
  out.push(compLen < n ? 'YES' : 'NO');
}
console.log(out.join('\n'));
