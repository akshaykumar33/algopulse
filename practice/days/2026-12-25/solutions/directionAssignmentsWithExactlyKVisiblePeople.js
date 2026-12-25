var countVisiblePeople = function(n, pos, k) {
  const MOD = 1000000007n;
  const total = n - 1;
  if (k < 0 || k > total) return 0;
  const r = Math.min(k, total - k);

  let num = 1n;
  let den = 1n;
  for (let i = 0; i < r; i++) {
    num = (num * BigInt(total - i)) % MOD;
    den = (den * BigInt(i + 1)) % MOD;
  }

  const modPow = (base, exp) => {
    let res = 1n;
    let b = base % MOD;
    let e = exp;
    while (e > 0n) {
      if (e & 1n) res = (res * b) % MOD;
      b = (b * b) % MOD;
      e >>= 1n;
    }
    return res;
  };

  const comb = (num * modPow(den, MOD - 2n)) % MOD;
  return Number((2n * comb) % MOD);
};

module.exports = countVisiblePeople;
