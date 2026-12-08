var countPermutations = function(complexity) {
  const MOD = 1000000007n;
  const n = complexity.length;
  const root = complexity[0];
  let ans = 1n;
  for (let i = 1; i < n; i++) {
    if (complexity[i] <= root) return 0;
    ans = (ans * BigInt(i)) % MOD;
  }
  return Number(ans);
};
