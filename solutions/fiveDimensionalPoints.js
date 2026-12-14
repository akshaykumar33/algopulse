const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  if (n > 11) {
    console.log(0);
    return;
  }
  const pts = new Int32Array(5 * n);
  for (let i = 0; i < 5 * n; i++) {
    pts[i] = parseInt(tokens[ptr++], 10);
  }
  const good = [];
  for (let i = 0; i < n; i++) {
    let ok = true;
    const offI = 5 * i;
    for (let j = 0; j < n && ok; j++) {
      if (j === i) continue;
      const offJ = 5 * j;
      for (let k = j + 1; k < n; k++) {
        if (k === i) continue;
        const offK = 5 * k;
        let dot = 0;
        for (let d = 0; d < 5; d++) {
          dot += (pts[offJ + d] - pts[offI + d]) * (pts[offK + d] - pts[offI + d]);
        }
        if (dot > 0) {
          ok = false;
          break;
        }
      }
    }
    if (ok) good.push(i + 1);
  }
  if (good.length === 0) {
    console.log(0);
  } else {
    console.log(good.length + '\n' + good.join('\n'));
  }
}

solve();
