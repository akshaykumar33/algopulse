const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let pos = 0;

const out = [];

function solve() {
  const T = parseInt(tokens[pos++], 10);
  for (let t = 0; t < T; t++) {
    const n = parseInt(tokens[pos++], 10);
    const q = parseInt(tokens[pos++], 10);
    const s = tokens[pos++];
    const pref = new Int32Array(n + 1);
    for (let i = 0; i + 2 < n; i++) {
      const a = s.charCodeAt(i);
      const b = s.charCodeAt(i + 1);
      const c = s.charCodeAt(i + 2);
      const ok = (a === b || a === c || b === c) ? 1 : 0;
      pref[i + 1] = pref[i] + ok;
    }
    for (let i = Math.max(0, n - 2); i < n; i++) {
      pref[i + 1] = pref[i];
    }
    for (let i = 0; i < q; i++) {
      const l = parseInt(tokens[pos++], 10) - 1;
      const r = parseInt(tokens[pos++], 10) - 1;
      if (r - l + 1 < 3) {
        out.push('NO');
      } else {
        out.push(pref[r - 1] - pref[l] > 0 ? 'YES' : 'NO');
      }
    }
  }
}

solve();
console.log(out.join('\n'));
