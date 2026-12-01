const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(input[idx++], 10);
const out = [];

function solve() {
  if (!input.length || !input[0]) return;
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const a = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    const lMax = new Float64Array(n);
    const lMin = new Float64Array(n);
    let curMax = a[0], curMin = a[0];
    lMax[0] = curMax; lMin[0] = curMin;
    for (let i = 1; i < n; i++) {
      curMax = Math.max(a[i], curMax + a[i]);
      curMin = Math.min(a[i], curMin + a[i]);
      lMax[i] = Math.max(lMax[i - 1], curMax);
      lMin[i] = Math.min(lMin[i - 1], curMin);
    }
    let rMax = a[n - 1], rMin = a[n - 1];
    let gMax = rMax, gMin = rMin;
    let ans = Math.max(Math.abs(lMax[n - 2] - gMin), Math.abs(gMax - lMin[n - 2]));
    for (let i = n - 2; i >= 1; i--) {
      rMax = Math.max(a[i], rMax + a[i]);
      rMin = Math.min(a[i], rMin + a[i]);
      if (rMax > gMax) gMax = rMax;
      if (rMin < gMin) gMin = rMin;
      const d1 = Math.abs(lMax[i - 1] - gMin);
      const d2 = Math.abs(gMax - lMin[i - 1]);
      if (d1 > ans) ans = d1;
      if (d2 > ans) ans = d2;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
