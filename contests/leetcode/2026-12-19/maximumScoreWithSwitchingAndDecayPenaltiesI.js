var maxScore = function(events, transitionCost, decay) {
  const n = events.length;
  const stride = n + 2;
  const NEG = -1e30;
  let dp = new Float64Array(3 * stride);
  let ndp = new Float64Array(3 * stride);
  dp.fill(NEG);
  ndp.fill(NEG);

  dp[0 * stride + 1] = events[0][0];
  dp[1 * stride + 1] = events[0][1];
  dp[2 * stride + 1] = events[0][2];

  const best = new Float64Array(3);
  for (let i = 1; i < n; i++) {
    const ev = events[i];
    for (let s = 0; s < 3; s++) {
      let mx = NEG;
      const base = s * stride;
      for (let k = 1; k <= i; k++) {
        if (dp[base + k] > mx) mx = dp[base + k];
      }
      best[s] = mx;
    }

    for (let s = 0; s < 3; s++) {
      const base = s * stride;
      let sw = NEG;
      for (let p = 0; p < 3; p++) {
        if (p !== s) {
          const val = best[p] - transitionCost[p][s];
          if (val > sw) sw = val;
        }
      }
      ndp[base + 1] = sw + ev[s];
      const dec = decay[s];
      const pts = ev[s];
      for (let k = 1; k <= i; k++) {
        ndp[base + k + 1] = dp[base + k] + pts - dec * k;
      }
    }

    const tmp = dp;
    dp = ndp;
    ndp = tmp;
  }

  let ans = NEG;
  for (let s = 0; s < 3; s++) {
    const base = s * stride;
    for (let k = 1; k <= n; k++) {
      if (dp[base + k] > ans) ans = dp[base + k];
    }
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  let data = '';
  try { data = fs.readFileSync(0, 'utf-8').trim(); } catch (_) {}
  if (data) {
    const out = [];
    for (const line of data.split(/\r?\n/)) {
      if (line.trim()) out.push(maxScore(...JSON.parse(line)));
    }
    console.log(out.join('\n'));
  } else {
    const tests = [
      [[[[9, 2, 1], [8, 3, 1], [2, 7, 1], [9, 2, 1]], [[0, 1, 6], [1, 0, 6], [6, 6, 0]], [4, 1, 1]], 27],
      [[[[5, 1, 1], [1, 8, 1], [5, 1, 1]], [[0, 2, 9], [9, 0, 9], [9, 9, 0]], [1, 1, 1]], 11],
      [[[[6, 2, 1], [6, 2, 1], [6, 2, 1]], [[0, 9, 9], [9, 0, 9], [9, 9, 0]], [1, 1, 1]], 15]
    ];
    for (let i = 0; i < tests.length; i++) {
      const got = maxScore(...tests[i][0]);
      const ok = got === tests[i][1];
      console.log(`Test ${i + 1}: ${ok ? 'PASS' : 'FAIL'} (got ${got}, expected ${tests[i][1]})`);
    }
  }
}

module.exports = maxScore;
