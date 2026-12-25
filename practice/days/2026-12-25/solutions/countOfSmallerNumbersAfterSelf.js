var countSmaller = function(nums) {
  const n = nums.length;
  const ans = new Array(n);
  const offset = 10001;
  const size = 20002;
  const bit = new Int32Array(size);
  const update = (i) => {
    for (; i < size; i += i & -i) bit[i]++;
  };
  const query = (i) => {
    let sum = 0;
    for (; i > 0; i -= i & -i) sum += bit[i];
    return sum;
  };
  for (let i = n - 1; i >= 0; i--) {
    const idx = nums[i] + offset;
    ans[i] = query(idx - 1);
    update(idx);
  }
  return ans;
};

module.exports = countSmaller;
