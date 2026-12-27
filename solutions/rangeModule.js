var RangeModule = function() {
  this.intervals = [];
};

RangeModule.prototype.addRange = function(left, right) {
  const arr = this.intervals;
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid][1] < left) lo = mid + 1;
    else hi = mid;
  }
  let i = lo;
  let nl = left;
  let nr = right;
  while (i < arr.length && arr[i][0] <= nr) {
    if (arr[i][0] < nl) nl = arr[i][0];
    if (arr[i][1] > nr) nr = arr[i][1];
    i++;
  }
  arr.splice(lo, i - lo, [nl, nr]);
};

RangeModule.prototype.queryRange = function(left, right) {
  const arr = this.intervals;
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid][0] <= left) lo = mid + 1;
    else hi = mid;
  }
  const idx = lo - 1;
  return idx >= 0 && arr[idx][1] >= right;
};

RangeModule.prototype.removeRange = function(left, right) {
  const arr = this.intervals;
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid][1] <= left) lo = mid + 1;
    else hi = mid;
  }
  let i = lo;
  const rep = [];
  while (i < arr.length && arr[i][0] < right) {
    if (arr[i][0] < left) rep.push([arr[i][0], left]);
    if (arr[i][1] > right) rep.push([right, arr[i][1]]);
    i++;
  }
  arr.splice(lo, i - lo, ...rep);
};

if (require.main === module) {
  const testCases = [
    {
      ops: ['RangeModule', 'addRange', 'removeRange', 'queryRange', 'queryRange', 'queryRange'],
      args: [[], [10, 20], [14, 16], [10, 14], [13, 15], [16, 17]],
      expected: [null, null, null, true, false, true]
    }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const out = [null];
    const obj = new RangeModule();
    for (let i = 1; i < tc.ops.length; i++) {
      const res = obj[tc.ops[i]](...tc.args[i]);
      out.push(res === undefined ? null : res);
    }
    const ok = JSON.stringify(out) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(out)}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = RangeModule;
