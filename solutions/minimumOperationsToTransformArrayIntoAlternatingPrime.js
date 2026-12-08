var minOperations = function(nums) {
  const MAX = 100005;
  const isPrime = new Uint8Array(MAX + 1).fill(1);
  isPrime[0] = 0;
  isPrime[1] = 0;
  for (let i = 2; i * i <= MAX; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= MAX; j += i) isPrime[j] = 0;
    }
  }
  const nextP = new Int32Array(MAX + 1);
  let cur = MAX;
  for (let i = MAX; i >= 0; i--) {
    if (isPrime[i]) cur = i;
    nextP[i] = cur;
  }
  let ans = 0;
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i];
    if ((i & 1) === 0) {
      ans += nextP[v] - v;
    } else if (isPrime[v]) {
      ans += v === 2 ? 2 : 1;
    }
  }
  return ans;
};
