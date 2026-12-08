var resultArray = function(nums, k) {
  const ans = new Array(k).fill(0);
  let cur = new Array(k).fill(0);
  for (let i = 0; i < nums.length; i++) {
    const r = nums[i] % k;
    const nxt = new Array(k).fill(0);
    nxt[r] = 1;
    for (let j = 0; j < k; j++) {
      if (cur[j] > 0) nxt[(j * r) % k] += cur[j];
    }
    for (let j = 0; j < k; j++) ans[j] += nxt[j];
    cur = nxt;
  }
  return ans;
};
