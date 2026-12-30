var removePalindromeSub = function(s) {
  let l = 0;
  let r = s.length - 1;
  while (l < r) {
    if (s[l] !== s[r]) return 2;
    l++;
    r--;
  }
  return 1;
};
