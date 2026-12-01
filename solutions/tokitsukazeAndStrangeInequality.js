const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
if (tokens.length && tokens[0] !== '') {
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const p = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) p[i] = parseInt(tokens[ptr++], 10);
    const S = n + 2;
    const suf = new Int16Array(S * S);
    for (let i = n; i >= 1; i--) {
      const base = i * S;
      const nxt = (i + 1) * S;
      const pv = p[i];
      for (let v = 1; v <= n; v++) {
        suf[base + v] = suf[nxt + v] + (pv < v ? 1 : 0);
      }
    }
    const preA = new Int32Array(S);
    let total = 0;
    for (let b = 2; b <= n - 2; b++) {
      const x = p[b - 1];
      for (let v = x + 1; v <= n; v++) preA[v]++;
      const pb = p[b];
      for (let c = b + 1; c < n; c++) {
        total += preA[p[c]] * suf[(c + 1) * S + pb];
      }
    }
    out.push(total);
  }
  console.log(out.join('\n'));
}
