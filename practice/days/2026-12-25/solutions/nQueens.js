var solveNQueens = function(n) {
  const ans = [];
  const cols = new Uint8Array(n);
  const diag1 = new Uint8Array(2 * n);
  const diag2 = new Uint8Array(2 * n);
  const pos = new Int32Array(n);

  const dfs = (r) => {
    if (r === n) {
      const board = new Array(n);
      for (let i = 0; i < n; i++) {
        const c = pos[i];
        board[i] = '.'.repeat(c) + 'Q' + '.'.repeat(n - 1 - c);
      }
      ans.push(board);
      return;
    }
    for (let c = 0; c < n; c++) {
      const d1 = r - c + n;
      const d2 = r + c;
      if (cols[c] || diag1[d1] || diag2[d2]) continue;
      cols[c] = 1;
      diag1[d1] = 1;
      diag2[d2] = 1;
      pos[r] = c;
      dfs(r + 1);
      cols[c] = 0;
      diag1[d1] = 0;
      diag2[d2] = 0;
    }
  };

  dfs(0);
  return ans;
};

module.exports = solveNQueens;
