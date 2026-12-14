const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const runs = new Int32Array(200005);
  const out = new Array(T);
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const s = tokens[ptr++];
    let m = 0;
    let i = 0;
    while (i < n) {
      let j = i + 1;
      while (j < n && s[j] === s[i]) j++;
      runs[m++] = j - i;
      i = j;
    }
    let ans = 0;
    let p = 0;
    for (let j = 0; j < m; j++) {
      if (p < j) p = j;
      while (p < m && runs[p] <= 1) p++;
      if (p < m) {
        runs[p]--;
        ans++;
      } else {
        ans += Math.ceil((m - j) / 2);
        break;
      }
    }
    out[tc] = ans;
  }
  console.log(out.join('\n'));
}

solve();
