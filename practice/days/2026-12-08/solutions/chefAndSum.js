const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const k = +data[ptr++];
  const seen = new Set();
  let ok = false;
  for (let i = 0; i < n; i++) {
    const x = +data[ptr++];
    if (!ok && seen.has(k - x)) ok = true;
    seen.add(x);
  }
  out.push(ok ? 'Yes' : 'No');
}
console.log(out.join('\n'));
