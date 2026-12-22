const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(data[ptr++], 10);
    const a = new Int32Array(n);
    const s = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const v = parseInt(data[ptr++], 10);
      a[i] = v;
      s[i] = v;
    }
    s.sort();
    let j = 0;
    for (let i = 0; i < n; i++) {
      if (a[i] === s[j]) j++;
    }
    out.push(n - j);
  }
  console.log(out.join('\n'));
}

solve();
