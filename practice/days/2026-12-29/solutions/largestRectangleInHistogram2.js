var largestRectangleArea = function(heights) {
  const n = heights.length;
  const st = [];
  let ans = 0;
  for (let i = 0; i <= n; i++) {
    const h = i === n ? 0 : heights[i];
    while (st.length > 0 && heights[st[st.length - 1]] > h) {
      const height = heights[st.pop()];
      const width = st.length === 0 ? i : i - st[st.length - 1] - 1;
      const area = height * width;
      if (area > ans) ans = area;
    }
    st.push(i);
  }
  return ans;
};

if (require.main === module) {
  const tests = [
    { input: [[2, 1, 5, 6, 2, 3]], expected: 10 },
    { input: [[2, 4]], expected: 4 },
    { input: [[0]], expected: 0 },
    { input: [[1, 1, 1, 1]], expected: 4 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = largestRectangleArea(...tests[i].input);
    if (got === tests[i].expected) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`largestRectangleInHistogram2: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = largestRectangleArea;
