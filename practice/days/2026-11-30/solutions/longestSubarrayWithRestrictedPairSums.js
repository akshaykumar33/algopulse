var longestSubarrayWithRestrictedPairSums = function(nums, k) {
  let n = nums.length;
  let maxLen = 0;
  let left = 0;
  let pq = [];

  function peek(pq) {
    return pq[0];
  }

  function comparePairs(a, b) {
    return a[0] - b[0];
  }

  function push(pq, val) {
    let low = 0;
    let high = pq.length;
    while (low < high) {
      let mid = Math.floor((low + high) / 2);
      if (comparePairs(pq[mid], val) < 0) {
        low = mid + 1;
      } else {
        high = mid;
      }
    }
    pq.splice(low, 0, val);
  }

  function pop(pq) {
    return pq.shift();
  }

  for (let right = 0; right < n; right++) {
    push(pq, [nums[right], right]);

    while (peek(pq)[0] + nums[right] > k) {
      left = Math.max(left, pop(pq)[1] + 1);
    }
    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
};

var solve = typeof longestSubarrayWithRestrictedPairSums !== 'undefined' ? longestSubarrayWithRestrictedPairSums : null;

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const lines = raw.split(/\r?\n/).filter(Boolean);
      for (const line of lines) {
        try {
          const parsed = JSON.parse(line);
          const result = Array.isArray(parsed) && solve.length > 1 ? solve(...parsed) : solve(parsed);
          console.log(JSON.stringify(result));
        } catch {
          console.log(JSON.stringify(solve(line)));
        }
      }
    }
  } catch (err) {
    console.error('Local runner error:', err.message);
  }
}
module.exports = solve;
