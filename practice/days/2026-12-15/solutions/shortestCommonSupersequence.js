var shortestCommonSupersequence = function(str1, str2) {
  const m = str1.length;
  const n = str2.length;
  const cols = n + 1;
  const dp = new Int32Array((m + 1) * cols);

  for (let i = 1; i <= m; i++) {
    const row = i * cols;
    const prev = row - cols;
    const c1 = str1.charCodeAt(i - 1);
    for (let j = 1; j <= n; j++) {
      if (c1 === str2.charCodeAt(j - 1)) {
        dp[row + j] = dp[prev + j - 1] + 1;
      } else {
        const up = dp[prev + j];
        const left = dp[row + j - 1];
        dp[row + j] = up >= left ? up : left;
      }
    }
  }

  const out = [];
  let i = m;
  let j = n;
  while (i > 0 && j > 0) {
    if (str1[i - 1] === str2[j - 1]) {
      out.push(str1[i - 1]);
      i--;
      j--;
    } else if (dp[(i - 1) * cols + j] >= dp[i * cols + j - 1]) {
      out.push(str1[i - 1]);
      i--;
    } else {
      out.push(str2[j - 1]);
      j--;
    }
  }

  while (i > 0) {
    out.push(str1[i - 1]);
    i--;
  }
  while (j > 0) {
    out.push(str2[j - 1]);
    j--;
  }

  out.reverse();
  return out.join('');
};
