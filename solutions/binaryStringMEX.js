const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const s = data[ptr++];
  const n = s.length;
  const next0 = new Int32Array(n + 2);
  const next1 = new Int32Array(n + 2);
  next0[n] = n;
  next0[n + 1] = n;
  next1[n] = n;
  next1[n + 1] = n;
  let p0 = n, p1 = n;
  for (let i = n - 1; i >= 0; i--) {
    if (s[i] === '0') p0 = i;
    else p1 = i;
    next0[i] = p0;
    next1[i] = p1;
  }
  if (next0[0] === n) {
    out.push('0');
    continue;
  }
  if (next1[0] === n) {
    out.push('1');
    continue;
  }
  const dp = new Int32Array(n + 2);
  dp[n] = 1;
  dp[n + 1] = 1;
  for (let i = n - 1; i >= 0; i--) {
    const n0 = next0[i];
    const n1 = next1[i];
    if (n0 === n || n1 === n) {
      dp[i] = 1;
    } else {
      const a = dp[n0 + 1];
      const b = dp[n1 + 1];
      dp[i] = 1 + (a < b ? a : b);
    }
  }
  let cur = next1[0] + 1;
  const res = ['1'];
  while (true) {
    if (next0[cur] === n) {
      res.push('0');
      break;
    }
    if (next1[cur] === n) {
      res.push('1');
      break;
    }
    const d0 = dp[next0[cur] + 1];
    const d1 = dp[next1[cur] + 1];
    if (d0 <= d1) {
      res.push('0');
      cur = next0[cur] + 1;
    } else {
      res.push('1');
      cur = next1[cur] + 1;
    }
  }
  out.push(res.join(''));
}
console.log(out.join('\n'));
