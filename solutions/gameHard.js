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
    for (let i = 0; i < n; i++) a[i] = parseInt(data[ptr++], 10);
    a.sort();
    a.reverse();
    const pref = new Float64Array(n + 1);
    for (let i = 1; i <= n; i++) pref[i] = pref[i - 1] + a[i - 1];
    const line = new Array(2 * n);
    let m = 1;
    const totalK = 2 * n;
    for (let k = 1; k <= totalK; k++) {
      while (m * 2 < k) m++;
      const maxM = k < n ? k : n;
      while (m < maxM && a[m] + 2 * k - 3 * (m + 1) + 2 >= 0) m++;
      const e = k - m;
      line[k - 1] = pref[m] + e * m - (e * (e + 1)) / 2;
    }
    out.push(line.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
