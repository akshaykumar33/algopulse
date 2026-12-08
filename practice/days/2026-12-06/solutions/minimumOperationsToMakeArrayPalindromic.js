var minOperations = function(nums) {
  const n = nums.length;
  const par = new Map();
  const find = (x) => {
    let cur = x;
    while (par.has(cur) && par.get(cur) !== cur) cur = par.get(cur);
    let root = cur;
    cur = x;
    while (par.has(cur) && par.get(cur) !== root) {
      const nxt = par.get(cur);
      par.set(cur, root);
      cur = nxt;
    }
    return root;
  };
  let ans = 0;
  for (let i = 0, j = n - 1; i < j; i++, j--) {
    const ra = find(nums[i]);
    const rb = find(nums[j]);
    if (ra !== rb) {
      par.set(ra, rb);
      ans++;
    }
  }
  return ans;
};
