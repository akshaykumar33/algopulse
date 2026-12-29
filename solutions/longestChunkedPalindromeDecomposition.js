var longestDecomposition = function(text) {
  let l = 0;
  let r = text.length - 1;
  let ans = 0;
  while (l <= r) {
    let matched = false;
    const maxLen = (r - l + 1) >> 1;
    for (let len = 1; len <= maxLen; len++) {
      let ok = true;
      for (let i = 0; i < len; i++) {
        if (text.charCodeAt(l + i) !== text.charCodeAt(r - len + 1 + i)) {
          ok = false;
          break;
        }
      }
      if (ok) {
        ans += 2;
        l += len;
        r -= len;
        matched = true;
        break;
      }
    }
    if (!matched) {
      ans += 1;
      break;
    }
  }
  return ans;
};
