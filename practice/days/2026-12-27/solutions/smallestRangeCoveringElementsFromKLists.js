var smallestRange = function(nums) {
  const h = [];
  const push = (item) => {
    h.push(item);
    let idx = h.length - 1;
    while (idx > 0) {
      const p = (idx - 1) >> 1;
      if (h[idx][0] < h[p][0]) {
        const tmp = h[idx];
        h[idx] = h[p];
        h[p] = tmp;
        idx = p;
      } else {
        break;
      }
    }
  };
  const pop = () => {
    const top = h[0];
    const last = h.pop();
    if (h.length > 0) {
      h[0] = last;
      let idx = 0;
      const len = h.length;
      while (true) {
        const l = (idx << 1) + 1;
        const r = l + 1;
        let best = idx;
        if (l < len && h[l][0] < h[best][0]) best = l;
        if (r < len && h[r][0] < h[best][0]) best = r;
        if (best === idx) break;
        const tmp = h[idx];
        h[idx] = h[best];
        h[best] = tmp;
        idx = best;
      }
    }
    return top;
  };
  let curMax = -Infinity;
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i][0];
    push([v, i, 0]);
    if (v > curMax) curMax = v;
  }
  let bestL = h[0][0];
  let bestR = curMax;
  while (true) {
    const [val, li, ei] = pop();
    if (curMax - val < bestR - bestL || (curMax - val === bestR - bestL && val < bestL)) {
      bestL = val;
      bestR = curMax;
    }
    if (ei + 1 === nums[li].length) break;
    const nv = nums[li][ei + 1];
    push([nv, li, ei + 1]);
    if (nv > curMax) curMax = nv;
  }
  return [bestL, bestR];
};

if (require.main === module) {
  const testCases = [
    { input: [[[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]]], expected: [20, 24] },
    { input: [[[1, 2, 3], [1, 2, 3], [1, 2, 3]]], expected: [1, 1] }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = smallestRange(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(actual)}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = smallestRange;
