var splitArray = function(nums) {
  const n = nums.length;
  const inc = new Uint8Array(n);
  const pref = new Float64Array(n);
  inc[0] = 1;
  pref[0] = nums[0];
  for (let i = 1; i < n; i++) {
    inc[i] = inc[i - 1] && nums[i] > nums[i - 1] ? 1 : 0;
    pref[i] = pref[i - 1] + nums[i];
  }
  const dec = new Uint8Array(n);
  const suff = new Float64Array(n);
  dec[n - 1] = 1;
  suff[n - 1] = nums[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    dec[i] = dec[i + 1] && nums[i] > nums[i + 1] ? 1 : 0;
    suff[i] = suff[i + 1] + nums[i];
  }
  let ans = Infinity;
  for (let i = 0; i < n - 1; i++) {
    if (inc[i] && dec[i + 1]) {
      const d = Math.abs(pref[i] - suff[i + 1]);
      if (d < ans) ans = d;
    }
  }
  return ans === Infinity ? -1 : ans;
};
