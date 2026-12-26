const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const T = parseInt(tokens[idx++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const s = tokens[idx++];
    const n = s.length;
    const pref = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      pref[i + 1] = pref[i] + (s.charCodeAt(i) === 49 ? 1 : 0);
    }
    let ans = 0;
    for (let k = 1; ; k++) {
      const w = k * k + k;
      if (w > n) break;
      const limit = n - w;
      for (let i = 0; i <= limit; i++) {
        if (pref[i + w] - pref[i] === k) {
          ans++;
        }
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
