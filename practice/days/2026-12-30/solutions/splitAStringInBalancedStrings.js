var balancedStringSplit = function(s) {
  let bal = 0;
  let ans = 0;
  for (let i = 0; i < s.length; i++) {
    bal += s[i] === 'R' ? 1 : -1;
    if (bal === 0) ans++;
  }
  return ans;
};
