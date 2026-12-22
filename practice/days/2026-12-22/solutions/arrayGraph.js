const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(data[ptr++], 10);
    const seen = new Uint8Array(n + 1);
    const distinct = [];
    const extras = [];
    for (let i = 0; i < n; i++) {
      const v = parseInt(data[ptr++], 10);
      if (seen[v] === 0) {
        seen[v] = 1;
        distinct.push(v);
      } else {
        extras.push(v);
      }
    }
    const res = new Int32Array(n + 1);
    const u = distinct.length;
    for (let i = 0; i < u; i++) {
      res[distinct[i]] = distinct[(i + 1) % u];
    }
    let eIdx = 0;
    for (let i = 1; i <= n; i++) {
      if (res[i] === 0) res[i] = extras[eIdx++];
    }
    const line = new Array(n);
    for (let i = 1; i <= n; i++) line[i - 1] = res[i];
    out.push(line.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
