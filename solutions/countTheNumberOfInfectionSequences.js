var numberOfSequence = function(n, sick) {
  const MOD = 1000000007n;
  const fact = new BigInt64Array(n + 1);
  const invFact = new BigInt64Array(n + 1);
  const pow2 = new BigInt64Array(n + 1);
  fact[0] = 1n;
  pow2[0] = 1n;
  for (let i = 1; i <= n; i++) {
    fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
    pow2[i] = (pow2[i - 1] * 2n) % MOD;
  }
  const modPow = (base, exp) => {
    let res = 1n;
    let b = base;
    let e = exp;
    while (e > 0n) {
      if (e & 1n) res = (res * b) % MOD;
      b = (b * b) % MOD;
      e >>= 1n;
    }
    return res;
  };
  invFact[n] = modPow(fact[n], MOD - 2n);
  for (let i = n - 1; i >= 0; i--) invFact[i] = (invFact[i + 1] * BigInt(i + 1)) % MOD;
  const m = sick.length;
  const total = n - m;
  let ans = fact[total];
  const left = sick[0];
  ans = (ans * invFact[left]) % MOD;
  const right = n - 1 - sick[m - 1];
  ans = (ans * invFact[right]) % MOD;
  for (let i = 1; i < m; i++) {
    const gap = sick[i] - sick[i - 1] - 1;
    if (gap > 0) {
      ans = (ans * invFact[gap]) % MOD;
      ans = (ans * pow2[gap - 1]) % MOD;
    }
  }
  return Number(ans);
};
