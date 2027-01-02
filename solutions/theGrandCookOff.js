const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(input[ptr++], 10);

const MAXN = 100;
const comb = Array.from({ length: MAXN + 1 }, () => new Float64Array(MAXN + 1));
for (let i = 0; i <= MAXN; i++) {
  comb[i][0] = 1;
  comb[i][i] = 1;
  for (let j = 1; j < i; j++) {
    comb[i][j] = comb[i - 1][j - 1] + comb[i - 1][j];
  }
}

const output = [];

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const c = readInt();
    const a = new Int32Array(c);
    let total = 0;
    for (let i = 0; i < c; i++) {
      a[i] = readInt();
      total += a[i];
    }
    if (c <= 1) {
      output.push('0.000000');
      continue;
    }
    const half = c >> 1;
    const stride = total + 1;
    const dp = new Float64Array((half + 1) * stride);
    dp[0] = 1;
    let curSum = 0;
    for (let i = 0; i < c; i++) {
      const val = a[i];
      curSum += val;
      const kMax = i + 1 < half ? i + 1 : half;
      for (let k = kMax; k >= 1; k--) {
        const curBase = k * stride;
        const prevBase = (k - 1) * stride;
        for (let s = curSum; s >= val; s--) {
          dp[curBase + s] += dp[prevBase + s - val];
        }
      }
    }
    let exp = 0;
    for (let k = 1; k <= half; k++) {
      const base = k * stride;
      const mult = k * 2 === c ? 1 : 2;
      let sumDiff = 0;
      for (let s = 0; s <= total; s++) {
        const cnt = dp[base + s];
        if (cnt !== 0) {
          const d = 2 * s - total;
          sumDiff += cnt * (d < 0 ? -d : d);
        }
      }
      exp += (sumDiff / comb[c][k]) * mult;
    }
    output.push((exp / (c - 1)).toFixed(6));
  }
  console.log(output.join('\n'));
}

solve();
