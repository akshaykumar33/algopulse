const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const deg = new Int32Array(100005);
  const out = new Array(T);
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    for (let i = 1; i <= n; i++) deg[i] = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = parseInt(tokens[ptr++], 10);
      const v = parseInt(tokens[ptr++], 10);
      deg[u]++;
      deg[v]++;
    }
    const s = tokens[ptr++];
    let c0 = 0;
    let c1 = 0;
    let cq = 0;
    let otherQ = 0;
    for (let i = 2; i <= n; i++) {
      const ch = s.charCodeAt(i - 1);
      if (deg[i] === 1) {
        if (ch === 48) c0++;
        else if (ch === 49) c1++;
        else cq++;
      } else if (ch === 63) {
        otherQ++;
      }
    }
    const root = s.charCodeAt(0);
    let ans = 0;
    if (root === 48) {
      ans = c1 + ((cq + 1) >> 1);
    } else if (root === 49) {
      ans = c0 + ((cq + 1) >> 1);
    } else if (c0 !== c1) {
      ans = (c0 > c1 ? c0 : c1) + (cq >> 1);
    } else {
      ans = c0 + ((otherQ & 1) ? ((cq + 1) >> 1) : (cq >> 1));
    }
    out[tc] = ans;
  }
  console.log(out.join('\n'));
}

solve();
