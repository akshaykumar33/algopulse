var countSuffix = function(nums, target) {
  const n = nums.length;
  const cnt = new Int32Array(100001);
  for (let i = 0; i < n; i++) {
    cnt[nums[i]]++;
    cnt[target[i]]--;
  }
  for (let i = 0; i < n; i++) {
    if (cnt[nums[i]] !== 0 || cnt[target[i]] !== 0) return 0;
  }
  let firstDiff = 0;
  while (firstDiff < n && nums[firstDiff] === target[firstDiff]) firstDiff++;
  let minStart = n - 1;
  while (minStart > 0 && target[minStart - 1] >= target[minStart]) minStart--;
  const lo = minStart;
  const hi = firstDiff < n - 1 ? firstDiff : n - 1;
  return hi >= lo ? hi - lo + 1 : 0;
};
