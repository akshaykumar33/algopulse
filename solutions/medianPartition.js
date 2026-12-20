const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const s = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      a[i] = v;
      s[i] = v;
    }
    s.sort();
    const med = s[n >> 1];

    const w = new Int8Array(n);
    for (let i = 0; i < n; i++) {
      if (a[i] < med) w[i] = -1;
      else if (a[i] > med) w[i] = 1;
      else w[i] = 0;
    }

    const dp = new Int32Array(n + 1);
    dp.fill(-1);
    dp[0] = 0;

    for (let i = 1; i <= n; i++) {
      let sum = 0;
      let zeros = 0;
      let best = -1;
      for (let j = i - 1; j >= 0; j--) {
        const v = w[j];
        if (v === 0) zeros++;
        else sum += v;
        if (((i - j) & 1) === 1 && dp[j] >= 0 && zeros > 0 && Math.abs(sum) < zeros) {
          const cand = dp[j] + 1;
          if (cand > best) best = cand;
        }
      }
      dp[i] = best;
    }

    out.push(dp[n]);
  }
}

solve();
console.log(out.join('\n'));
