const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[ptr++]);
  const m = Number(data[ptr++]);
  const k = Number(data[ptr++]);
  const s = data[ptr++];
  let pos = 0;
  let swim = 0;
  let ok = true;
  while (pos <= n) {
    if (pos === 0 || s[pos - 1] === 'L') {
      if (pos + m >= n + 1) break;
      let log = -1;
      let water = -1;
      const lim = pos + m;
      for (let j = pos + 1; j <= lim; j++) {
        if (s[j - 1] === 'L') log = j;
        else if (s[j - 1] === 'W') water = j;
      }
      if (log !== -1) pos = log;
      else if (water !== -1) pos = water;
      else {
        ok = false;
        break;
      }
    } else {
      pos++;
      swim++;
      if (swim > k) {
        ok = false;
        break;
      }
      if (pos <= n && s[pos - 1] === 'C') {
        ok = false;
        break;
      }
    }
  }
  out.push(ok ? 'YES' : 'NO');
}

console.log(out.join('\n'));
