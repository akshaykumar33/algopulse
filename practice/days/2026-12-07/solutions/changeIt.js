const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const freq = new Int32Array(101);
  let mx = 0;
  for (let i = 0; i < n; i++) {
    const x = +data[ptr++];
    freq[x]++;
    if (freq[x] > mx) mx = freq[x];
  }
  out.push(n - mx);
}
console.log(out.join('\n'));
