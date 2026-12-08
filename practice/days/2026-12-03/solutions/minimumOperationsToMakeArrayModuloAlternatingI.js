var minOperations = function(nums, k) {
  const n = nums.length;
  const even = new Int32Array(k);
  const odd = new Int32Array(k);
  for (let i = 0; i < n; i++) {
    const mod = nums[i] % k;
    const arr = (i & 1) === 0 ? even : odd;
    for (let r = 0; r < k; r++) {
      const d = (r - mod + k) % k;
      const c = d <= k - d ? d : k - d;
      arr[r] += c;
    }
  }
  let ans = 1e15;
  for (let x = 0; x < k; x++) {
    for (let y = 0; y < k; y++) {
      if (x !== y && even[x] + odd[y] < ans) ans = even[x] + odd[y];
    }
  }
  return ans;
};
