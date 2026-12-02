var minOperations = function(nums) {
  const MAX = 8192;
  const dist = new Int32Array(MAX + 1);
  dist.fill(MAX);
  for (let x = 1; x <= MAX; x++) {
    let t = x;
    let rev = 0;
    while (t > 0) {
      rev = (rev << 1) | (t & 1);
      t >>= 1;
    }
    if (rev === x) dist[x] = 0;
  }
  for (let x = 2; x <= MAX; x++) {
    if (dist[x - 1] + 1 < dist[x]) dist[x] = dist[x - 1] + 1;
  }
  for (let x = MAX - 1; x >= 1; x--) {
    if (dist[x + 1] + 1 < dist[x]) dist[x] = dist[x + 1] + 1;
  }
  const n = nums.length;
  const ans = new Array(n);
  for (let i = 0; i < n; i++) {
    ans[i] = dist[nums[i]];
  }
  return ans;
};
