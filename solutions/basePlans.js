const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const p = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const row = tokens[ptr++];
      for (let j = 0; j < n; j++) {
        if (row.charCodeAt(j) === 49) {
          p[i] = j;
          break;
        }
      }
    }
    let ans = 0;
    for (let l = 0; l < n; l++) {
      let mn = p[l];
      let mx = p[l];
      for (let r = l; r < n; r++) {
        const v = p[r];
        if (v < mn) mn = v;
        if (v > mx) mx = v;
        if (mx - mn === r - l) ans++;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
