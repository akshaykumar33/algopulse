const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const r = +data[ptr++];
  const c = +data[ptr++];
  const x = +data[ptr++];
  const d = new Float64Array(r * c);
  for (let i = 0; i < r * c; i++) d[i] = +data[ptr++];
  for (let i = 0; i < r * c; i++) d[i] -= +data[ptr++];
  const diffC = new Float64Array(c + 1);
  for (let i = 0; i < r; i++) {
    diffC.fill(0);
    let run = 0;
    const base = i * c;
    for (let j = 0; j < c; j++) {
      run += diffC[j];
      const cur = d[base + j] + run;
      if (j <= c - x) {
        if (cur !== 0) {
          run -= cur;
          diffC[j + x] += cur;
        }
        d[base + j] = 0;
      } else {
        d[base + j] = cur;
      }
    }
  }
  const diffR = new Float64Array(r + 1);
  let ok = true;
  for (let j = c - x + 1; j < c && ok; j++) {
    diffR.fill(0);
    let run = 0;
    for (let i = 0; i < r; i++) {
      run += diffR[i];
      const cur = d[i * c + j] + run;
      if (i <= r - x) {
        if (cur !== 0) {
          run -= cur;
          diffR[i + x] += cur;
        }
      } else if (cur !== 0) {
        ok = false;
        break;
      }
    }
  }
  out.push(ok ? 'Yes' : 'No');
}
console.log(out.join('\n'));
