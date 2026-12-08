var orderOfLargestPlusSign = function(n, mines) {
  const blocked = new Uint8Array(n * n);
  for (let i = 0; i < mines.length; i++) {
    blocked[mines[i][0] * n + mines[i][1]] = 1;
  }
  const best = new Int16Array(n * n).fill(n);
  for (let i = 0; i < n; i++) {
    let l = 0, r = 0, u = 0, d = 0;
    for (let j = 0; j < n; j++) {
      const k = n - 1 - j;
      l = blocked[i * n + j] ? 0 : l + 1;
      if (l < best[i * n + j]) best[i * n + j] = l;
      r = blocked[i * n + k] ? 0 : r + 1;
      if (r < best[i * n + k]) best[i * n + k] = r;
      u = blocked[j * n + i] ? 0 : u + 1;
      if (u < best[j * n + i]) best[j * n + i] = u;
      d = blocked[k * n + i] ? 0 : d + 1;
      if (d < best[k * n + i]) best[k * n + i] = d;
    }
  }
  let ans = 0;
  for (let i = 0; i < n * n; i++) {
    if (best[i] > ans) ans = best[i];
  }
  return ans;
};
