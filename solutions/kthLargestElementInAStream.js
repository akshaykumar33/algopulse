var KthLargest = function(k, nums) {
  this.k = k;
  this.h = [];
  for (let i = 0; i < nums.length; i++) {
    this.add(nums[i]);
  }
};

KthLargest.prototype._siftUp = function(idx) {
  const h = this.h;
  while (idx > 0) {
    const p = (idx - 1) >> 1;
    if (h[idx] < h[p]) {
      const tmp = h[idx];
      h[idx] = h[p];
      h[p] = tmp;
      idx = p;
    } else {
      break;
    }
  }
};

KthLargest.prototype._siftDown = function(idx) {
  const h = this.h;
  const len = h.length;
  while (true) {
    const l = (idx << 1) + 1;
    const r = l + 1;
    let best = idx;
    if (l < len && h[l] < h[best]) best = l;
    if (r < len && h[r] < h[best]) best = r;
    if (best === idx) break;
    const tmp = h[idx];
    h[idx] = h[best];
    h[best] = tmp;
    idx = best;
  }
};

KthLargest.prototype.add = function(val) {
  const h = this.h;
  if (h.length < this.k) {
    h.push(val);
    this._siftUp(h.length - 1);
  } else if (val > h[0]) {
    h[0] = val;
    this._siftDown(0);
  }
  return h[0];
};

if (require.main === module) {
  const testCases = [
    {
      ops: ['KthLargest', 'add', 'add', 'add', 'add', 'add'],
      args: [[3, [4, 5, 8, 2]], [3], [5], [10], [9], [4]],
      expected: [null, 4, 5, 5, 8, 8]
    },
    {
      ops: ['KthLargest', 'add', 'add', 'add', 'add'],
      args: [[4, [7, 7, 7, 7, 8, 3]], [2], [10], [9], [9]],
      expected: [null, 7, 7, 7, 8]
    }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const out = [null];
    const obj = new KthLargest(...tc.args[0]);
    for (let i = 1; i < tc.ops.length; i++) {
      out.push(obj.add(...tc.args[i]));
    }
    const ok = JSON.stringify(out) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(out)}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = KthLargest;
