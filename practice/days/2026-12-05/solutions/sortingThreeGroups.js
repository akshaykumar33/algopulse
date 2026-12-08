var minimumOperations = function(nums) {
  let d1 = 0;
  let d2 = 0;
  let d3 = 0;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    if (x === 1) {
      d1++;
      if (d1 > d2) d2 = d1;
      if (d2 > d3) d3 = d2;
    } else if (x === 2) {
      d2++;
      if (d2 > d3) d3 = d2;
    } else {
      d3++;
    }
  }
  return nums.length - d3;
};
