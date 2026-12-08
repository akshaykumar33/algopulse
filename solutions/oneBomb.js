const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const m = +data[ptr++];
const g = new Array(n);
const rc = new Int32Array(n);
const cc = new Int32Array(m);
let tot = 0;
for (let r = 0; r < n; r++) {
  const row = data[ptr++];
  g[r] = row;
  for (let c = 0; c < m; c++) {
    if (row[c] === '*') {
      rc[r]++;
      cc[c]++;
      tot++;
    }
  }
}
let ar = -1, ac = -1;
for (let r = 0; r < n && ar === -1; r++) {
  for (let c = 0; c < m; c++) {
    const cov = rc[r] + cc[c] - (g[r][c] === '*' ? 1 : 0);
    if (cov === tot) {
      ar = r + 1;
      ac = c + 1;
      break;
    }
  }
}
if (ar === -1) console.log('NO');
else console.log('YES\n' + ar + ' ' + ac);
