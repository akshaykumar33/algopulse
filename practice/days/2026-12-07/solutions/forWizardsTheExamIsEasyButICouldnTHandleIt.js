const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = +data[ptr++];
  let bestD = 0;
  let bl = 1;
  let br = 1;
  for (let l = 0; l < n; l++) {
    const x = a[l];
    let d = 0;
    for (let r = l + 1; r < n; r++) {
      if (a[r] < x) d--;
      else if (a[r] > x) d++;
      if (d < bestD) {
        bestD = d;
        bl = l + 1;
        br = r + 1;
      }
    }
  }
  out.push(bl + ' ' + br);
}
console.log(out.join('\n'));
