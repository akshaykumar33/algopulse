const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const m = readInt();
    const cnt = new Int32Array(m + 1);
    for (let i = 0; i < n; i++) {
      cnt[readInt()]++;
    }
    const pref = new Int32Array(m + 1);
    for (let i = 1; i <= m; i++) {
      pref[i] = pref[i - 1] + cnt[i];
    }

    const maxK = m < 18 ? m : 18;
    const ans = new Float64Array(maxK + 1);

    for (let L = 1; L <= m; L++) {
      const D = Math.floor(m / L);
      let k = 1;
      let nextP = 2;
      let running = 0;
      for (let d = 1; d <= D; d++) {
        if (d === nextP) {
          const lp = L * d;
          const val = running + cnt[lp] * d + (n - pref[lp]) * (d - 1);
          if (val > ans[k]) ans[k] = val;
          k++;
          nextP *= 2;
        }
        let r = (d + 1) * L - 1;
        if (r > m) r = m;
        running += d * (pref[r] - pref[d * L - 1]);
      }
      while (k <= maxK) {
        if (running > ans[k]) ans[k] = running;
        k++;
      }
    }

    const res = new Array(m);
    for (let i = 1; i <= m; i++) {
      res[i - 1] = ans[i <= maxK ? i : maxK];
    }
    print(res.join(' '));
  }
}

solve();
printAll();
