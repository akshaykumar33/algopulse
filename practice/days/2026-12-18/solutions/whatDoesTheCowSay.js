const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = +input[idx++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +input[idx++], k = +input[idx++];
    const s = input[idx++];
    const stPos = new Int32Array(n / 2 + 2), stPref = new Float64Array(n / 2 + 2);
    let sp = 0, front = 0, inner = 0;
    for (let i = 0; i < n; i++) {
      if (s[i] === '(') {
        const pp = sp ? stPos[sp - 1] : -1, pf = sp ? stPref[sp - 1] : 0;
        const pref = pf + (i - pp - 1) / 2;
        stPos[sp] = i; stPref[sp] = pref; sp++;
        if (pref <= k && sp > front) front = sp;
        let lo = 0, hi = sp - 1;
        while (lo < hi) {
          const m = (lo + hi) >> 1;
          if (stPref[m] >= pref - k) hi = m; else lo = m + 1;
        }
        if (sp - lo > inner) inner = sp - lo;
      } else sp--;
    }
    out.push(Math.max(inner, Math.min(n / 2, front + k)));
  }
  console.log(out.join('\n'));
}

solve();
