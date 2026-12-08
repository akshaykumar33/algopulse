const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function zFunc(s) {
  const n = s.length;
  const z = new Int32Array(n);
  let l = 0, r = 0;
  for (let i = 1; i < n; i++) {
    if (i < r) z[i] = Math.min(r - i, z[i - l]);
    while (i + z[i] < n && s.charCodeAt(z[i]) === s.charCodeAt(i + z[i])) z[i]++;
    if (i + z[i] > r) {
      l = i;
      r = i + z[i];
    }
  }
  return z;
}

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const s = toks[ptr++];
    const n = s.length;
    const zF = zFunc(s);
    let rev = '';
    for (let i = n - 1; i >= 0; i--) rev += s[i];
    const zR = zFunc(rev);
    let ans = 0;
    const half = n >> 1;
    for (let l1 = 1; l1 < half; l1++) {
      const l2 = half - l1;
      if (zF[l1] >= l1 && zR[l2] >= l2) ans++;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
