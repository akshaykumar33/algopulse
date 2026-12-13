const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

const MOD = 23102009;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const s = tokens[ptr++];
    const t = tokens[ptr++];
    const n = s.length;
    const m = t.length;

    let dpPrev = new Int32Array(m + 1);
    let dpCur = new Int32Array(m + 1);
    let cntPrev = new Int32Array(m + 1);
    let cntCur = new Int32Array(m + 1);
    cntPrev.fill(1);

    for (let i = 1; i <= n; i++) {
      const ch = s.charCodeAt(i - 1);
      dpCur[0] = 0;
      cntCur[0] = 1;
      for (let j = 1; j <= m; j++) {
        if (ch === t.charCodeAt(j - 1)) {
          dpCur[j] = dpPrev[j - 1] + 1;
          cntCur[j] = cntPrev[j - 1];
        } else {
          const up = dpPrev[j];
          const left = dpCur[j - 1];
          if (up > left) {
            dpCur[j] = up;
            cntCur[j] = cntPrev[j];
          } else if (left > up) {
            dpCur[j] = left;
            cntCur[j] = cntCur[j - 1];
          } else {
            dpCur[j] = up;
            let c = cntPrev[j] + cntCur[j - 1];
            if (dpPrev[j - 1] === up) c -= cntPrev[j - 1];
            c %= MOD;
            if (c < 0) c += MOD;
            cntCur[j] = c;
          }
        }
      }
      let tmp = dpPrev;
      dpPrev = dpCur;
      dpCur = tmp;
      tmp = cntPrev;
      cntPrev = cntCur;
      cntCur = tmp;
    }

    out.push(dpPrev[m] + ' ' + cntPrev[m]);
  }
  console.log(out.join('\n'));
}

solve();
