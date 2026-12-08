var maxOperations = function(s) {
  let ones = 0;
  let ans = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '1') {
      ones++;
    } else if (i > 0 && s[i - 1] === '1') {
      ans += ones;
    }
  }
  return ans;
};
