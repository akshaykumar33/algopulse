var minOperations = function(k) {
  let ans = k;
  const lim = Math.ceil(Math.sqrt(k)) + 1;
  for (let v = 1; v <= lim; v++) {
    const ops = (v - 1) + Math.ceil(k / v) - 1;
    if (ops < ans) ans = ops;
  }
  return ans;
};
