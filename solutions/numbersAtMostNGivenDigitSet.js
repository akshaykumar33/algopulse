var atMostNGivenDigitSet = function(digits, n) {
  const s = String(n);
  const len = s.length;
  const m = digits.length;
  let ans = 0;
  let p = 1;
  for (let i = 1; i < len; i++) {
    p *= m;
    ans += p;
  }
  const pow = new Array(len).fill(1);
  for (let i = 1; i < len; i++) {
    pow[i] = pow[i - 1] * m;
  }
  for (let i = 0; i < len; i++) {
    const ch = s[i];
    let hasSame = false;
    for (let j = 0; j < m; j++) {
      if (digits[j] < ch) {
        ans += pow[len - 1 - i];
      } else if (digits[j] === ch) {
        hasSame = true;
      }
    }
    if (!hasSame) return ans;
  }
  return ans + 1;
};
