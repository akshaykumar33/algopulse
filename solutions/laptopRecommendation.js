const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const freq = new Int32Array(11);
  for (let i = 0; i < n; i++) freq[+data[ptr++]]++;
  let mx = 0, idx = -1, tie = false;
  for (let i = 1; i <= 10; i++) {
    if (freq[i] > mx) { mx = freq[i]; idx = i; tie = false; }
    else if (freq[i] === mx) tie = true;
  }
  out.push(tie ? 'CONFUSED' : idx);
}
console.log(out.join('\n'));
