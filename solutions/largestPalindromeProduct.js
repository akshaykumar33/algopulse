var largestPalindrome = function(n) {
  if (n === 1) return 9;
  const upper = 10n ** BigInt(n);
  for (let z = 2n; z < upper; z++) {
    const left = upper - z;
    let rev = 0n;
    let x = left;
    while (x > 0n) {
      rev = rev * 10n + (x % 10n);
      x /= 10n;
    }
    const disc = z * z - 4n * rev;
    if (disc >= 0n) {
      let lo = 0n;
      let hi = z;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1n;
        const sq = mid * mid;
        if (sq === disc) {
          const p = left * upper + rev;
          return Number(p % 1337n);
        }
        if (sq < disc) lo = mid + 1n;
        else hi = mid - 1n;
      }
    }
  }
  return 0;
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const lines = raw.split(/\r?\n/).filter(Boolean);
      for (const line of lines) {
        console.log(JSON.stringify(largestPalindrome(JSON.parse(line))));
      }
    }
  } catch (e) {}
}

module.exports = largestPalindrome;
