var unmarkedSumArray = function(nums, queries) {
  const n = nums.length;
  const m = queries.length;
  let sum = 0;
  const ord = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    sum += nums[i];
    ord[i] = i;
  }
  ord.sort((a, b) => (nums[a] !== nums[b] ? nums[a] - nums[b] : a - b));
  const marked = new Uint8Array(n);
  let ptr = 0;
  const ans = new Array(m);
  for (let i = 0; i < m; i++) {
    const idx = queries[i][0];
    let k = queries[i][1];
    if (!marked[idx]) {
      marked[idx] = 1;
      sum -= nums[idx];
    }
    while (k > 0 && ptr < n) {
      const c = ord[ptr++];
      if (!marked[c]) {
        marked[c] = 1;
        sum -= nums[c];
        k--;
      }
    }
    ans[i] = sum;
  }
  return ans;
};
