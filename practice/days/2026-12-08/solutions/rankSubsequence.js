const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const l = new Int32Array(n);
  const r = new Int32Array(n);
  const u = new Int32Array(n);
  const v = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    l[i] = +data[ptr++];
    r[i] = +data[ptr++];
    u[i] = +data[ptr++];
    v[i] = +data[ptr++];
  }
  let ans = 0;
  for (let m = n; m >= 1; m--) {
    let j = 1;
    for (let i = 0; i < n && j <= m; i++) {
      if (j >= l[i] && j <= r[i]) continue;
      const rr = m - j + 1;
      if (rr >= u[i] && rr <= v[i]) continue;
      j++;
    }
    if (j > m) {
      ans = m;
      break;
    }
  }
  out.push(ans);
}
console.log(out.join('\n'));
