var sumOfLargestPrimes = function(s) {
  const isPrime = (x) => {
    if (x < 2) return false;
    if (x === 2 || x === 3) return true;
    if (x % 2 === 0 || x % 3 === 0) return false;
    for (let i = 5; i * i <= x; i += 6) {
      if (x % i === 0 || x % (i + 2) === 0) return false;
    }
    return true;
  };

  const primes = new Set();
  const n = s.length;
  for (let i = 0; i < n; i++) {
    let val = 0;
    for (let j = i; j < n; j++) {
      val = val * 10 + (s.charCodeAt(j) - 48);
      if (!primes.has(val) && isPrime(val)) {
        primes.add(val);
      }
    }
  }

  const arr = Array.from(primes);
  arr.sort((a, b) => b - a);
  let ans = 0;
  for (let i = 0; i < Math.min(3, arr.length); i++) {
    ans += arr[i];
  }
  return ans;
};

module.exports = sumOfLargestPrimes;
