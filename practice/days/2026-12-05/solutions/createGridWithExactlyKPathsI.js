var createGrid = function(m, n, k) {
  const g = Array.from({ length: m }, () => new Array(n).fill('#'));
  if (k === 1) {
    for (let c = 0; c < n; c++) g[0][c] = '.';
    for (let r = 0; r < m; r++) g[r][n - 1] = '.';
    return g.map((r) => r.join(''));
  }
  if (m === 1 || n === 1) return [];
  if (k === 2) {
    for (let c = 0; c <= n - 2; c++) g[0][c] = '.';
    for (let r = 0; r <= m - 2; r++) g[r][n - 2] = '.';
    g[m - 2][n - 1] = '.';
    g[m - 1][n - 2] = '.';
    g[m - 1][n - 1] = '.';
    return g.map((r) => r.join(''));
  }
  if (k === 3) {
    if (m + n < 5) return [];
    if (n >= 3) {
      for (let c = 0; c <= n - 3; c++) g[0][c] = '.';
      for (let r = 0; r <= m - 2; r++) g[r][n - 3] = '.';
      for (let r = m - 2; r < m; r++) {
        for (let c = n - 3; c < n; c++) g[r][c] = '.';
      }
      return g.map((r) => r.join(''));
    }
    for (let r = 0; r <= m - 3; r++) g[r][0] = '.';
    for (let r = m - 3; r < m; r++) {
      g[r][0] = '.';
      g[r][1] = '.';
    }
    return g.map((r) => r.join(''));
  }
  if (m + n < 6) return [];
  if (m >= 3 && n >= 3) {
    for (let c = 0; c <= n - 3; c++) g[0][c] = '.';
    for (let r = 0; r <= m - 3; r++) g[r][n - 3] = '.';
    for (let r = m - 3; r < m; r++) {
      for (let c = n - 3; c < n; c++) g[r][c] = '.';
    }
    g[m - 3][n - 1] = '#';
    g[m - 1][n - 3] = '#';
    return g.map((r) => r.join(''));
  }
  if (m === 2) {
    for (let c = 0; c < n; c++) g[0][c] = '.';
    for (let c = n - 4; c < n; c++) g[1][c] = '.';
    return g.map((r) => r.join(''));
  }
  for (let r = 0; r < m; r++) g[r][0] = '.';
  for (let r = m - 4; r < m; r++) g[r][1] = '.';
  return g.map((r) => r.join(''));
};
