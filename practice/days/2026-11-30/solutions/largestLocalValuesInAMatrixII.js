var countLocalMaximums = function(matrix) {
  const n = matrix.length;
  const m = matrix[0].length;
  const K = 32 - Math.clz32(m);
  const st = Array.from({ length: n }, () => Array.from({ length: K }, () => new Int32Array(m)));

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      st[r][0][c] = matrix[r][c];
    }
    for (let k = 1; k < K; k++) {
      const len = 1 << (k - 1);
      for (let c = 0; c + (1 << k) <= m; c++) {
        st[r][k][c] = Math.max(st[r][k - 1][c], st[r][k - 1][c + len]);
      }
    }
  }

  const queryRow = (r, c1, c2) => {
    if (c1 > c2) return -1;
    const k = 31 - Math.clz32(c2 - c1 + 1);
    return Math.max(st[r][k][c1], st[r][k][c2 - (1 << k) + 1]);
  };

  let count = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      const x = matrix[r][c];
      if (x === 0) continue;

      const rMin = Math.max(0, r - x);
      const rMax = Math.min(n - 1, r + x);
      let isLocalMax = true;

      for (let curR = rMin; curR <= rMax; curR++) {
        const isBoundary = Math.abs(curR - r) === x;
        const c1 = isBoundary ? Math.max(0, c - x + 1) : Math.max(0, c - x);
        const c2 = isBoundary ? Math.min(m - 1, c + x - 1) : Math.min(m - 1, c + x);

        if (c1 <= c2) {
          if (queryRow(curR, c1, c2) > x) {
            isLocalMax = false;
            break;
          }
        }
      }

      if (isLocalMax) count++;
    }
  }

  return count;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(countLocalMaximums(JSON.parse(lines[i]))));
    }
  }
}

module.exports = countLocalMaximums;
