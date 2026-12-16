var appealSum = function(s) {
  const last = new Int32Array(26).fill(-1);
  let ans = 0;
  const n = s.length;
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    ans += (i - last[c]) * (n - i);
    last[c] = i;
  }
  return ans;
};
