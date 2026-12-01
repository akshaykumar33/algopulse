var bowlSubarrays = function(nums) {
  const n = nums.length;
  let ans = 0;
  const stack = new Int32Array(n);
  let top = 0;

  for (let i = 0; i < n; i++) {
    const v = nums[i];

    while (top > 0 && nums[stack[top - 1]] < v) {
      const l = stack[--top];
      if (i - l >= 2) ans++;
    }

    if (top > 0) {
      const l = stack[top - 1];
      if (i - l >= 2) ans++;
    }

    stack[top++] = i;
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(bowlSubarrays(JSON.parse(lines[i]))));
    }
  }
}

module.exports = bowlSubarrays;
