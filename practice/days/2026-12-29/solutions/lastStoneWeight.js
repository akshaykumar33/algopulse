var lastStoneWeight = function(stones) {
  const heap = [];
  const push = (val) => {
    heap.push(val);
    let idx = heap.length - 1;
    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      if (heap[idx] > heap[parent]) {
        const tmp = heap[idx];
        heap[idx] = heap[parent];
        heap[parent] = tmp;
        idx = parent;
      } else break;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let idx = 0;
      const len = heap.length;
      while ((idx << 1) + 1 < len) {
        let left = (idx << 1) + 1;
        let right = left + 1;
        let best = idx;
        if (heap[left] > heap[best]) best = left;
        if (right < len && heap[right] > heap[best]) best = right;
        if (best !== idx) {
          const tmp = heap[idx];
          heap[idx] = heap[best];
          heap[best] = tmp;
          idx = best;
        } else break;
      }
    }
    return top;
  };

  for (let i = 0; i < stones.length; i++) push(stones[i]);
  while (heap.length > 1) {
    const y = pop();
    const x = pop();
    if (y > x) push(y - x);
  }
  return heap.length === 1 ? heap[0] : 0;
};

if (require.main === module) {
  const testCases = [
    { input: [[2, 7, 4, 1, 8, 1]], expected: 1 },
    { input: [[1]], expected: 1 },
    { input: [[2, 2]], expected: 0 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = lastStoneWeight(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'} #${idx + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(actual)}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = lastStoneWeight;
