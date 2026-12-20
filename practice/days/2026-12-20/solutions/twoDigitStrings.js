const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const a = data[ptr++];
    const b = data[ptr++];
    const n = a.length;
    const m = b.length;
    const pa = new Uint8Array(n + 1);
    const pb = new Uint8Array(m + 1);
    for (let i = 1; i <= n; i++) {
      pa[i] = (pa[i - 1] + (a.charCodeAt(i - 1) - 48)) % 10;
    }
    for (let j = 1; j <= m; j++) {
      pb[j] = (pb[j - 1] + (b.charCodeAt(j - 1) - 48)) % 10;
    }
    if (pa[n] !== pb[m]) {
      out.push(-1);
      continue;
    }
    const n1 = n - 1;
    const m1 = m - 1;
    let prev = new Int16Array(m1 + 1);
    let curr = new Int16Array(m1 + 1);
    for (let i = 1; i <= n1; i++) {
      const x = pa[i];
      for (let j = 1; j <= m1; j++) {
        if (x === pb[j]) {
          curr[j] = prev[j - 1] + 1;
        } else {
          curr[j] = prev[j] > curr[j - 1] ? prev[j] : curr[j - 1];
        }
      }
      const tmp = prev;
      prev = curr;
      curr = tmp;
    }
    out.push(prev[m1] + 1);
  }
  console.log(out.join('\n'));
}

solve();
