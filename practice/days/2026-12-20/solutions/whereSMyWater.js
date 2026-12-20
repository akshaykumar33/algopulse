const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const h = nextInt();
    const a = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();

    const bestL = new Float64Array(n);
    const bestR = new Float64Array(n + 1);

    for (let c = 0; c < n; c++) {
      if (a[c] >= h) continue;
      let mx = a[c];
      let pref = h - mx;
      for (let j = c - 1; j >= 0; j--) {
        if (a[j] > mx) mx = a[j];
        pref += h - mx;
      }
      mx = a[c];
      let cur = pref;
      if (cur > bestL[c]) bestL[c] = cur;
      for (let m = c + 1; m < n; m++) {
        if (a[m] > mx) mx = a[m];
        cur += h - mx;
        if (cur > bestL[m]) bestL[m] = cur;
      }

      mx = a[c];
      let suf = h - mx;
      for (let j = c + 1; j < n; j++) {
        if (a[j] > mx) mx = a[j];
        suf += h - mx;
      }
      mx = a[c];
      cur = suf;
      if (cur > bestR[c]) bestR[c] = cur;
      for (let m = c - 1; m >= 0; m--) {
        if (a[m] > mx) mx = a[m];
        cur += h - mx;
        if (cur > bestR[m]) bestR[m] = cur;
      }
    }

    let ans = 0;
    for (let m = 0; m < n; m++) {
      const cand = bestL[m] + bestR[m + 1];
      if (cand > ans) ans = cand;
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
