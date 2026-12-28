var binaryGap = function(n) {
  let ans = 0;
  let last = -1;
  let pos = 0;
  while (n > 0) {
    if (n & 1) {
      if (last !== -1) {
        const gap = pos - last;
        if (gap > ans) ans = gap;
      }
      last = pos;
    }
    n >>= 1;
    pos++;
  }
  return ans;
};
