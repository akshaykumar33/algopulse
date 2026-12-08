var minCost = function(grid) {
  const m = grid.length;
  const n = grid[0].length;
  let row = Array.from({ length: n }, () => new BigUint64Array(16));
  const setXor = (cur, v, nxt) => {
    const shift = BigInt(v);
    for (let b = 0; b < 16; b++) {
      let x = cur[b];
      while (x !== 0n) {
        const lsb = x & -x;
        const pos = b * 64 + (lsb.toString(2).length - 1);
        const y = pos ^ v;
        nxt[y >> 6] |= 1n << BigInt(y & 63);
        x ^= lsb;
      }
    }
  };
  row[0][grid[0][0] >> 6] |= 1n << BigInt(grid[0][0] & 63);
  for (let c = 1; c < n; c++) {
    setXor(row[c - 1], grid[0][c], row[c]);
  }
  for (let r = 1; r < m; r++) {
    const nrow = Array.from({ length: n }, () => new BigUint64Array(16));
    setXor(row[0], grid[r][0], nrow[0]);
    for (let c = 1; c < n; c++) {
      const comb = new BigUint64Array(16);
      for (let b = 0; b < 16; b++) comb[b] = row[c][b] | nrow[c - 1][b];
      setXor(comb, grid[r][c], nrow[c]);
    }
    row = nrow;
  }
  const end = row[n - 1];
  for (let v = 0; v < 1024; v++) {
    if ((end[v >> 6] & (1n << BigInt(v & 63))) !== 0n) return v;
  }
  return -1;
};
