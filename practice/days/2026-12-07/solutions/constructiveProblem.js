const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  const present = new Uint8Array(n + 2);
  for (let i = 0; i < n; i++) {
    const v = +data[ptr++];
    a[i] = v;
    if (v <= n + 1) present[v] = 1;
  }
  let m = 0;
  while (present[m]) m++;
  if (present[m + 1]) {
    let l = n, r = -1;
    for (let i = 0; i < n; i++) {
      if (a[i] === m + 1) {
        if (i < l) l = i;
        if (i > r) r = i;
      }
    }
    const check = new Uint8Array(m);
    for (let i = 0; i < l; i++) if (a[i] < m) check[a[i]] = 1;
    for (let i = r + 1; i < n; i++) if (a[i] < m) check[a[i]] = 1;
    let ok = true;
    for (let v = 0; v < m; v++) {
      if (!check[v]) { ok = false; break; }
    }
    out.push(ok ? 'Yes' : 'No');
  } else {
    out.push(n > m ? 'Yes' : 'No');
  }
}
console.log(out.join('\n'));
