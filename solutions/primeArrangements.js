var numPrimeArrangements = function(n) {
  const MOD = 1000000007n;
  let primes = 0;
  for (let x = 2; x <= n; x++) {
    let ok = true;
    for (let d = 2; d * d <= x; d++) {
      if (x % d === 0) {
        ok = false;
        break;
      }
    }
    if (ok) primes++;
  }
  let ans = 1n;
  for (let i = 2; i <= primes; i++) ans = (ans * BigInt(i)) % MOD;
  for (let i = 2; i <= n - primes; i++) ans = (ans * BigInt(i)) % MOD;
  return Number(ans);
};
