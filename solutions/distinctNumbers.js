const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    const lim = 2 * n;
    const present = new Uint8Array(lim + 1);
    let maxA = 0;
    for (let i = 0; i < n; i++) {
      const v = parseInt(tokens[ptr++], 10);
      present[v] = 1;
      if (v > maxA) maxA = v;
    }

    let score1 = 0;
    let cnt1 = 0;
    let valid1 = true;
    for (let v = 1; v <= lim && cnt1 < k; v++) {
      if (!present[v]) {
        if (v > maxA) {
          valid1 = false;
          break;
        }
        score1 += maxA - v;
        cnt1++;
      }
    }
    if (cnt1 < k) valid1 = false;

    let score2 = 0;
    if (!present[lim]) {
      let cnt2 = 0;
      for (let v = 1; v < lim && cnt2 < k - 1; v++) {
        if (!present[v]) {
          score2 += lim - v;
          cnt2++;
        }
      }
    }

    out.push(valid1 && score1 > score2 ? score1 : score2);
  }
  console.log(out.join('\n'));
}

solve();
