var numEquivDominoPairs = function(dominoes) {
  const cnt = new Int32Array(100);
  let ans = 0;
  for (let i = 0; i < dominoes.length; i++) {
    let a = dominoes[i][0];
    let b = dominoes[i][1];
    const key = a <= b ? a * 10 + b : b * 10 + a;
    ans += cnt[key];
    cnt[key]++;
  }
  return ans;
};
