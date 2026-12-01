var primeSubarray = function(nums, k) {
  const MAX = 50000;
  const isPrime = new Uint8Array(MAX + 1);
  isPrime[2] = 1;
  for (let i = 3; i <= MAX; i += 2) isPrime[i] = 1;
  for (let i = 3; i * i <= MAX; i += 2) {
    if (isPrime[i] === 1) {
      for (let j = i * i; j <= MAX; j += 2 * i) {
        isPrime[j] = 0;
      }
    }
  }

  const n = nums.length;
  const P = [];
  const vals = [];
  for (let i = 0; i < n; i++) {
    if (isPrime[nums[i]] === 1) {
      P.push(i);
      vals.push(nums[i]);
    }
  }

  const m = P.length;
  if (m < 2) return 0;

  const maxDeque = new Int32Array(m);
  const minDeque = new Int32Array(m);
  let maxHead = 0, maxTail = 0;
  let minHead = 0, minTail = 0;

  let l = 0;
  let ans = 0;

  for (let r = 0; r < m; r++) {
    const v = vals[r];

    while (maxTail > maxHead && vals[maxDeque[maxTail - 1]] <= v) maxTail--;
    maxDeque[maxTail++] = r;

    while (minTail > minHead && vals[minDeque[minTail - 1]] >= v) minTail--;
    minDeque[minTail++] = r;

    while (vals[maxDeque[maxHead]] - vals[minDeque[minHead]] > k) {
      l++;
      if (maxDeque[maxHead] < l) maxHead++;
      if (minDeque[minHead] < l) minHead++;
    }

    if (l <= r - 1) {
      const prevPrimeIdx = l > 0 ? P[l - 1] : -1;
      const startWays = P[r - 1] - prevPrimeIdx;
      const endWays = (r + 1 < m ? P[r + 1] : n) - P[r];
      ans += startWays * endWays;
    }
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(primeSubarray(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = primeSubarray;
