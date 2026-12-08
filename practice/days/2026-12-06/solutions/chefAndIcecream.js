const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let c5 = 0;
  let c10 = 0;
  let ok = true;
  for (let i = 0; i < n; i++) {
    const x = +data[ptr++];
    if (!ok) continue;
    if (x === 5) {
      c5++;
    } else if (x === 10) {
      if (c5 > 0) { c5--; c10++; }
      else ok = false;
    } else {
      if (c10 > 0) c10--;
      else if (c5 >= 2) c5 -= 2;
      else ok = false;
    }
  }
  out.push(ok ? 'YES' : 'NO');
}
console.log(out.join('\n'));
