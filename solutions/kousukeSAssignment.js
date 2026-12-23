const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[ptr++]);
  const seen = new Set();
  seen.add(0);
  let pref = 0;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    pref += Number(data[ptr++]);
    if (seen.has(pref)) {
      ans++;
      seen.clear();
      pref = 0;
      seen.add(0);
    } else {
      seen.add(pref);
    }
  }
  out.push(ans);
}

console.log(out.join('\n'));
