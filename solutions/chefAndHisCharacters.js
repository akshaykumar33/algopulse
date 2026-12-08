const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const s = data[ptr++];
  const n = s.length;
  let ans = 0;
  for (let i = 0; i + 3 < n; i++) {
    let mask = 0;
    for (let j = 0; j < 4; j++) {
      const ch = s[i + j];
      if (ch === 'c') mask |= 1;
      else if (ch === 'h') mask |= 2;
      else if (ch === 'e') mask |= 4;
      else if (ch === 'f') mask |= 8;
    }
    if (mask === 15) ans++;
  }
  out.push(ans > 0 ? 'lovely ' + ans : 'normal');
}
console.log(out.join('\n'));
