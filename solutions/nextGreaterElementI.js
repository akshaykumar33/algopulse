var nextGreaterElement = function(nums1, nums2) {
  const nxt = new Map();
  const st = [];
  for (let i = 0; i < nums2.length; i++) {
    const v = nums2[i];
    while (st.length > 0 && v > st[st.length - 1]) {
      nxt.set(st.pop(), v);
    }
    st.push(v);
  }
  const res = new Array(nums1.length);
  for (let i = 0; i < nums1.length; i++) {
    res[i] = nxt.has(nums1[i]) ? nxt.get(nums1[i]) : -1;
  }
  return res;
};

if (require.main === module) {
  const tests = [
    { input: [[4, 1, 2], [1, 3, 4, 2]], expected: [-1, 3, -1] },
    { input: [[2, 4], [1, 2, 3, 4]], expected: [3, -1] }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = nextGreaterElement(...tests[i].input);
    if (JSON.stringify(got) === JSON.stringify(tests[i].expected)) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`nextGreaterElementI: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = nextGreaterElement;
