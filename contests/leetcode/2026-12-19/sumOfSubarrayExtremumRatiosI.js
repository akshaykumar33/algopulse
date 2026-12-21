var sumOfExtremumRatios = function(nums) {
  const n = nums.length;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    let mn = nums[i];
    let mx = nums[i];
    for (let j = i; j < n; j++) {
      const v = nums[j];
      if (v < mn) mn = v;
      if (v > mx) mx = v;
      ans += mx / mn;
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
      if (line.trim()) out.push(sumOfExtremumRatios(JSON.parse(line)).toFixed(5));
    }
    console.log(out.join('\n'));
  } else {
    const tests = [
      [[1, 3, 2], 10.5],
      [[3, 7], 4.333333333333333],
      [[6, 6, 6, 6, 6], 15]
    ];
    for (let i = 0; i < tests.length; i++) {
      const got = sumOfExtremumRatios(tests[i][0]);
      const ok = Math.abs(got - tests[i][1]) <= 1e-5;
      console.log(`Test ${i + 1}: ${ok ? 'PASS' : 'FAIL'} (got ${got}, expected ${tests[i][1]})`);
    }
  }
}

module.exports = sumOfExtremumRatios;
