var compareBitonicSums = function(nums) {
  const n = nums.length;
  let p = 0;
  while (p + 1 < n && nums[p] < nums[p + 1]) p++;
  let left = 0;
  for (let i = 0; i <= p; i++) left += nums[i];
  let right = 0;
  for (let i = p; i < n; i++) right += nums[i];
  if (left > right) return 0;
  if (right > left) return 1;
  return -1;
};
