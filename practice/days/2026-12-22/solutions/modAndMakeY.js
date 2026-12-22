const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(data[ptr++], 10);
    const x = parseInt(data[ptr++], 10);
    const y = parseInt(data[ptr++], 10);
    let firstBad = n + 1;
    const items = [];
    for (let i = 1; i <= n; i++) {
      const v = parseInt(data[ptr++], 10);
      if (v <= y && i < firstBad) firstBad = i;
      if (v > y && v <= x) items.push([v, i]);
    }
    if (firstBad === 1) {
      out.push('0\n');
      continue;
    }
    items.sort((a, b) => (b[0] !== a[0] ? b[0] - a[0] : a[1] - b[1]));
    const INF = n + 1;
    const dp = new Int32Array(x + 1);
    dp.fill(INF);
    dp[x] = 0;
    let prevVal = -1;
    for (let i = 0; i < items.length; i++) {
      const b = items[i][0];
      const idx = items[i][1];
      if (idx >= firstBad) continue;
      if (b === prevVal) continue;
      prevVal = b;
      for (let v = b; v <= x; v++) {
        const cur = dp[v];
        if (cur === INF) continue;
        const nv = v % b;
        const nc = cur > idx ? cur : idx;
        if (nc < dp[nv]) dp[nv] = nc;
      }
    }
    const startK = dp[y] === 0 ? 1 : dp[y];
    if (startK >= firstBad) {
      out.push('0\n');
    } else {
      const res = [];
      for (let k = startK; k < firstBad; k++) res.push(k);
      out.push(res.length + '\n' + res.join(' '));
    }
  }
  console.log(out.join('\n'));
}

solve();
