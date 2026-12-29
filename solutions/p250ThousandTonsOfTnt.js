const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const pref = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
      pref[i + 1] = pref[i] + readInt();
    }
    let ans = 0;
    for (let k = 1; k * k <= n; k++) {
      if (n % k !== 0) continue;
      if (k < n) {
        let mn = Infinity;
        let mx = -Infinity;
        for (let i = k; i <= n; i += k) {
          const s = pref[i] - pref[i - k];
          if (s < mn) mn = s;
          if (s > mx) mx = s;
        }
        const diff = mx - mn;
        if (diff > ans) ans = diff;
      }
      const k2 = n / k;
      if (k2 !== k && k2 < n) {
        let mn = Infinity;
        let mx = -Infinity;
        for (let i = k2; i <= n; i += k2) {
          const s = pref[i] - pref[i - k2];
          if (s < mn) mn = s;
          if (s > mx) mx = s;
        }
        const diff = mx - mn;
        if (diff > ans) ans = diff;
      }
    }
    print(ans);
  }
}

solve();
printAll();
