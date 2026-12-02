var rob = function(nums, colors) {
  const n = nums.length;
  let robPrev = nums[0];
  let skipPrev = 0;
  for (let i = 1; i < n; i++) {
    const bestPrev = robPrev > skipPrev ? robPrev : skipPrev;
    const robCur = (colors[i] === colors[i - 1] ? skipPrev : bestPrev) + nums[i];
    skipPrev = bestPrev;
    robPrev = robCur;
  }
  return robPrev > skipPrev ? robPrev : skipPrev;
};
