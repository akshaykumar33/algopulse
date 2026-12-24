const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

const output = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readInt();
    const d = new Int32Array(n);
    const pref = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
      const c = readInt();
      d[i] = readInt();
      pref[i + 1] = pref[i] + a - c;
    }
    let ans = 0;
    for (let l = 0; l < n; l++) {
      let mx = d[l];
      let mn = d[l];
      const base = pref[l];
      for (let r = l; r < n; r++) {
        const v = d[r];
        if (v > mx) mx = v;
        if (v < mn) mn = v;
        const diff = mx - mn;
        const cur = pref[r + 1] - base - diff * diff;
        if (cur > ans) ans = cur;
      }
    }
    output.push(ans);
  }
}

solve();
console.log(output.join('\n'));
