const fs = require('fs');
const raw = fs.readFileSync(0, 'utf8').trim();
const tokens = raw.length ? raw.split(/\s+/) : [];
let ptr = 0;

function better(r, a, b) {
  let cnt = 0;
  const oa = a * 5;
  const ob = b * 5;
  for (let j = 0; j < 5; j++) {
    if (r[oa + j] < r[ob + j]) cnt++;
  }
  return cnt >= 3;
}

function solve() {
  if (ptr >= tokens.length) return;
  const t = +tokens[ptr++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +tokens[ptr++];
    const r = new Int32Array(n * 5);
    for (let i = 0; i < n * 5; i++) r[i] = +tokens[ptr++];
    let cand = 0;
    for (let i = 1; i < n; i++) {
      if (better(r, i, cand)) cand = i;
    }
    let ok = true;
    for (let i = 0; i < n; i++) {
      if (i !== cand && !better(r, cand, i)) {
        ok = false;
        break;
      }
    }
    out.push(ok ? cand + 1 : -1);
  }
  console.log(out.join('\n'));
}

solve();
