var shortestSubarray = function(nums, k) {
  const n = nums.length;
  const pref = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + nums[i];
  }
  const dq = new Int32Array(n + 1);
  let head = 0;
  let tail = 0;
  let ans = n + 1;
  for (let i = 0; i <= n; i++) {
    while (head < tail && pref[i] - pref[dq[head]] >= k) {
      const len = i - dq[head];
      if (len < ans) ans = len;
      head++;
    }
    while (head < tail && pref[dq[tail - 1]] >= pref[i]) {
      tail--;
    }
    dq[tail++] = i;
  }
  return ans <= n ? ans : -1;
};
