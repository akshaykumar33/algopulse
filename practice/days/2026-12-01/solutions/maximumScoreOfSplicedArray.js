var maximumsSplicedArray = function(nums1, nums2) {
  const n = nums1.length;
  let s1 = 0;
  let s2 = 0;
  let cur1 = 0;
  let cur2 = 0;
  let best1 = 0;
  let best2 = 0;

  for (let i = 0; i < n; i++) {
    const a = nums1[i];
    const b = nums2[i];
    s1 += a;
    s2 += b;
    const d = b - a;
    cur1 = cur1 > 0 ? cur1 + d : d;
    if (cur1 > best1) best1 = cur1;
    cur2 = cur2 > 0 ? cur2 - d : -d;
    if (cur2 > best2) best2 = cur2;
  }

  return Math.max(s1 + best1, s2 + best2);
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const parsed = JSON.parse(raw);
      console.log(JSON.stringify(maximumsSplicedArray(parsed[0], parsed[1])));
    }
  } catch (e) {}
}

module.exports = maximumsSplicedArray;
