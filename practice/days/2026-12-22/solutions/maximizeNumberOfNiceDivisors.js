var maxNiceDivisors = function(primeFactors) {
  if (primeFactors <= 3) return primeFactors;
  const MOD = 1000000007n;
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
  const q = BigInt(Math.floor(primeFactors / 3));
  const r = primeFactors % 3;
  if (r === 0) return Number(modPow(3n, q));
  if (r === 1) return Number((modPow(3n, q - 1n) * 4n) % MOD);
  return Number((modPow(3n, q) * 2n) % MOD);
};
