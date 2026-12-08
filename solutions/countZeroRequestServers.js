var countServers = function(n, logs, x, queries) {
  logs.sort((a, b) => a[1] - b[1]);
  const qIdx = Array.from({ length: queries.length }, (_, i) => i);
  qIdx.sort((a, b) => queries[a] - queries[b]);
  const cnt = new Int32Array(n + 1);
  let active = 0;
  let l = 0;
  let r = 0;
  const ans = new Array(queries.length);
  for (let i = 0; i < qIdx.length; i++) {
    const idx = qIdx[i];
    const endT = queries[idx];
    const startT = endT - x;
    while (r < logs.length && logs[r][1] <= endT) {
      const s = logs[r][0];
      if (cnt[s] === 0) active++;
      cnt[s]++;
      r++;
    }
    while (l < logs.length && logs[l][1] < startT) {
      const s = logs[l][0];
      cnt[s]--;
      if (cnt[s] === 0) active--;
      l++;
    }
    ans[idx] = n - active;
  }
  return ans;
};
