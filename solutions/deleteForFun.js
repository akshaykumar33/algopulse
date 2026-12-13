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
    const s = tokens[ptr++];
    if (s[k - 1] === '0') {
      out.push('-1');
      continue;
    }
    const remIdx = new Int32Array(n - 1);
    const remVal = new Uint8Array(n - 1);
    for (let i = 0; i < n - 1; i++) {
      const p = (k - 1 + 1 + i) % n;
      remIdx[i] = p + 1;
      remVal[i] = s.charCodeAt(p) - 48;
    }
    let l = 0;
    let r = n - 2;
    if (remVal[l] === 1 && remVal[r] === 1) {
      out.push('-1');
      continue;
    }
    const ans = new Int32Array(n);
    let len = 0;
    ans[len++] = k;
    if (remVal[l] === 0) {
      ans[len++] = remIdx[l++];
    } else {
      ans[len++] = remIdx[r--];
    }
    while (l <= r) {
      if (l === r) {
        ans[len++] = remIdx[l++];
        break;
      }
      if (remVal[l] === 1) {
        ans[len++] = remIdx[l++];
        ans[len++] = remIdx[l++];
      } else if (remVal[r] === 1) {
        ans[len++] = remIdx[r--];
        ans[len++] = remIdx[r--];
      } else {
        ans[len++] = remIdx[l++];
        ans[len++] = remIdx[r--];
      }
    }
    out.push(ans.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
