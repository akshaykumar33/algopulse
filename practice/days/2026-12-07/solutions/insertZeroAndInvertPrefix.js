const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = +data[ptr++];
  if (a[n - 1] === 1) {
    out.push('NO');
    continue;
  }
  const seq = [];
  let i = n - 1;
  while (i >= 0) {
    let j = i - 1;
    while (j >= 0 && a[j] === 1) j--;
    const ones = i - 1 - j;
    for (let z = 0; z < ones; z++) seq.push(0);
    seq.push(ones);
    i = j;
  }
  out.push('YES', seq.join(' '));
}
console.log(out.join('\n'));
