var countSpecialNumbers = function(n) {
  const s = String(n);
  const len = s.length;

  const perm = (a, b) => {
    let res = 1;
    for (let i = 0; i < b; i++) {
      res *= a - i;
    }
    return res;
  };

  let ans = 0;
  for (let i = 1; i < len; i++) {
    ans += 9 * perm(9, i - 1);
  }

  let mask = 0;
  for (let i = 0; i < len; i++) {
    const cur = s.charCodeAt(i) - 48;
    const start = i === 0 ? 1 : 0;
    for (let d = start; d < cur; d++) {
      if ((mask & (1 << d)) === 0) {
        ans += perm(9 - i, len - 1 - i);
      }
    }
    if ((mask & (1 << cur)) !== 0) {
      return ans;
    }
    mask |= 1 << cur;
  }

  return ans + 1;
};
