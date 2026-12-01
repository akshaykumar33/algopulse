var maxArea = function(mat) {
  const m = mat.length;
  const n = mat[0].length;
  const dp = Array.from({ length: m }, () => new Int32Array(n));
  const downDp = Array.from({ length: m }, () => new Int32Array(n));

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (mat[i][j] === 1) {
        let val = 1;
        if (i > 0 && j > 0) {
          val = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        }
        dp[i][j] = val;
      }
    }
  }

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (mat[i][j] === 1) {
        let val = 1;
        if (i + 1 < m && j + 1 < n) {
          val = 1 + Math.min(downDp[i + 1][j], downDp[i][j + 1], downDp[i + 1][j + 1]);
        }
        downDp[i][j] = val;
      }
    }
  }

  const topMax = new Int32Array(m);
  let curMax = 0;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (dp[i][j] > curMax) curMax = dp[i][j];
    }
    topMax[i] = curMax;
  }

  const bottomMax = new Int32Array(m);
  curMax = 0;
  for (let i = m - 1; i >= 0; i--) {
    for (let j = 0; j < n; j++) {
      if (downDp[i][j] > curMax) curMax = downDp[i][j];
    }
    bottomMax[i] = curMax;
  }

  const leftMax = new Int32Array(n);
  curMax = 0;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < m; i++) {
      if (dp[i][j] > curMax) curMax = dp[i][j];
    }
    leftMax[j] = curMax;
  }

  const rightMax = new Int32Array(n);
  curMax = 0;
  for (let j = n - 1; j >= 0; j--) {
    for (let i = 0; i < m; i++) {
      if (downDp[i][j] > curMax) curMax = downDp[i][j];
    }
    rightMax[j] = curMax;
  }

  let bestK = 0;
  for (let i = 0; i < m - 1; i++) {
    const k = Math.min(topMax[i], bottomMax[i + 1]);
    if (k > bestK) bestK = k;
  }
  for (let j = 0; j < n - 1; j++) {
    const k = Math.min(leftMax[j], rightMax[j + 1]);
    if (k > bestK) bestK = k;
  }

  return bestK * bestK;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(maxArea(JSON.parse(lines[i]))));
    }
  }
}

module.exports = maxArea;
