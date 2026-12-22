var countSubarrays = function(nums) {
  const seen = new Set();
  let ans = 0;
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i];
    if (seen.has(v)) {
      ans++;
    } else {
      seen.add(v);
    }
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  let data = '';
  try { data = fs.readFileSync(0, 'utf-8').trim(); } catch (_) {}
  if (data) {
    const out = [];
    for (const line of data.split(/\r?\n/)) {
      if (line.trim()) out.push(countSubarrays(JSON.parse(line)));
    }
    console.log(out.join('\n'));
  } else {
    const tests = [
      [[1, 2, 1, 2, 1], 3],
      [[2, 2, 2], 2],
      [[1, 2, 3], 0]
    ];
    for (let i = 0; i < tests.length; i++) {
      const got = countSubarrays(tests[i][0]);
      const ok = got === tests[i][1];
      console.log(`Test ${i + 1}: ${ok ? 'PASS' : 'FAIL'} (got ${got}, expected ${tests[i][1]})`);
    }
  }
}

module.exports = countSubarrays;
