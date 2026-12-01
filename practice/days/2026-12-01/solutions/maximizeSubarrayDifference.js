const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!tokens[0]) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const d = new Float64Array(n);
    for (let i = 0; i < n; i++) d[i] = parseFloat(tokens[ptr++]);
    const maxL = new Float64Array(n);
    const minL = new Float64Array(n);
    let curMax = d[0];
    let curMin = d[0];
    maxL[0] = d[0];
    minL[0] = d[0];
    for (let i = 1; i < n; i++) {
      const v = d[i];
      curMax = curMax + v > v ? curMax + v : v;
      curMin = curMin + v < v ? curMin + v : v;
      maxL[i] = maxL[i - 1] > curMax ? maxL[i - 1] : curMax;
      minL[i] = minL[i - 1] < curMin ? minL[i - 1] : curMin;
    }
    let ans = 0;
    let rightMax = d[n - 1];
    let rightMin = d[n - 1];
    curMax = d[n - 1];
    curMin = d[n - 1];
    for (let i = n - 2; i >= 0; i--) {
      const d1 = rightMax - minL[i];
      const d2 = maxL[i] - rightMin;
      if (d1 > ans) ans = d1;
      if (d2 > ans) ans = d2;
      const v = d[i];
      curMax = curMax + v > v ? curMax + v : v;
      curMin = curMin + v < v ? curMin + v : v;
      if (curMax > rightMax) rightMax = curMax;
      if (curMin < rightMin) rightMin = curMin;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
