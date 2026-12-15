var countGoodIntegers = function(n, k) {
  const fact = new Array(n + 1);
  fact[0] = 1;
  for (let i = 1; i <= n; i++) {
    fact[i] = fact[i - 1] * i;
  }

  const half = (n + 1) >> 1;
  const start = Math.pow(10, half - 1);
  const end = Math.pow(10, half) - 1;
  const odd = (n & 1) === 1;

  const seen = new Set();
  const cnt = new Int32Array(10);
  let ans = 0;

  for (let x = start; x <= end; x++) {
    let pal = x;
    let temp = odd ? Math.floor(x / 10) : x;
    while (temp > 0) {
      pal = pal * 10 + (temp % 10);
      temp = Math.floor(temp / 10);
    }

    if (pal % k !== 0) continue;

    cnt.fill(0);
    let t = pal;
    while (t > 0) {
      cnt[t % 10]++;
      t = Math.floor(t / 10);
    }

    let key = 0;
    for (let d = 9; d >= 0; d--) {
      key = key * 11 + cnt[d];
    }
    if (seen.has(key)) continue;
    seen.add(key);

    let denom = 1;
    for (let d = 0; d < 10; d++) {
      denom *= fact[cnt[d]];
    }
    ans += ((n - cnt[0]) * fact[n - 1]) / denom;
  }

  return ans;
};
