var countLargestGroup = function(n) {
  const cnt = new Int32Array(40);
  let mx = 0;
  for (let i = 1; i <= n; i++) {
    let x = i;
    let s = 0;
    while (x > 0) {
      s += x % 10;
      x = Math.floor(x / 10);
    }
    cnt[s]++;
    if (cnt[s] > mx) mx = cnt[s];
  }
  let ans = 0;
  for (let i = 1; i < 40; i++) {
    if (cnt[i] === mx) ans++;
  }
  return ans;
};
