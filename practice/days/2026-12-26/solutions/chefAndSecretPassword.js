const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const T = parseInt(tokens[idx++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(tokens[idx++], 10);
    const s = tokens[idx++];
    const z = new Int32Array(n);
    let l = 0;
    let r = 0;
    for (let i = 1; i < n; i++) {
      if (i <= r) {
        const k = i - l;
        z[i] = r - i + 1 < z[k] ? r - i + 1 : z[k];
      }
      while (i + z[i] < n && s.charCodeAt(z[i]) === s.charCodeAt(i + z[i])) {
        z[i]++;
      }
      if (i + z[i] - 1 > r) {
        l = i;
        r = i + z[i] - 1;
      }
    }
    const first = s.charCodeAt(0);
    let ans = n;
    for (let i = 1; i < n; i++) {
      if (s.charCodeAt(i) === first && z[i] < ans) {
        ans = z[i];
      }
    }
    out.push(s.slice(0, ans));
  }
  console.log(out.join('\n'));
}

solve();
