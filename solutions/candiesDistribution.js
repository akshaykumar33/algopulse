const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const l = new Int32Array(n);
  const r = new Int32Array(n);
  for (let i = 0; i < n; i++) l[i] = parseInt(toks[ptr++], 10);
  for (let i = 0; i < n; i++) r[i] = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    a[i] = n - l[i] - r[i];
    if (a[i] < 1 || a[i] > n) {
      console.log('NO');
      return;
    }
  }
  for (let i = 0; i < n; i++) {
    let lc = 0;
    let rc = 0;
    for (let j = 0; j < i; j++) if (a[j] > a[i]) lc++;
    for (let j = i + 1; j < n; j++) if (a[j] > a[i]) rc++;
    if (lc !== l[i] || rc !== r[i]) {
      console.log('NO');
      return;
    }
  }
  console.log('YES\n' + a.join(' '));
}

solve();
