var sortedArrayToBST = function(nums) {
  const build = (l, r) => {
    if (l > r) return null;
    const mid = (l + r) >> 1;
    return new TreeNode(nums[mid], build(l, mid - 1), build(mid + 1, r));
  };
  return build(0, nums.length - 1);
};
