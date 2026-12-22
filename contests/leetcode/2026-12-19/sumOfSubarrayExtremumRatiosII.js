class RangeAddBIT {
  constructor(n) {
    this.n = n;
    this.b1 = new Float64Array(n + 2);
    this.b2 = new Float64Array(n + 2);
  }
  _add(bit, idx, val) {
    const n = this.n;
    for (let i = idx; i <= n; i += i & -i) {
      bit[i] += val;
    }
  }
  rangeAdd(l, r, val) {
    this._add(this.b1, l, val);
    this._add(this.b1, r + 1, -val);
    this._add(this.b2, l, val * (l - 1));
    this._add(this.b2, r + 1, -val * r);
  }
  _pref(idx) {
    let s1 = 0;
    let s2 = 0;
    for (let i = idx; i > 0; i -= i & -i) {
      s1 += this.b1[i];
      s2 += this.b2[i];
    }
    return s1 * idx - s2;
  }
  rangeSum(l, r) {
    return this._pref(r) - this._pref(l - 1);
  }
}

var sumOfExtremumRatiosII = function(nums) {
  const n = nums.length;
  const bitMax = new RangeAddBIT(n);
  const bitInvMin = new RangeAddBIT(n);

  const maxL = new Int32Array(n);
  const maxV = new Int32Array(n);
  let maxTop = 0;

  const minL = new Int32Array(n);
  const minV = new Int32Array(n);
  let minTop = 0;

  let curSum = 0;
  let ans = 0;

  for (let i = 0; i < n; i++) {
    const r = i + 1;
    const x = nums[i];
    const invX = 1 / x;

    let segL = r;
    while (maxTop > 0 && maxV[maxTop - 1] <= x) {
      maxTop--;
      const pL = maxL[maxTop];
      const oldMx = maxV[maxTop];
      const diff = x - oldMx;
      if (diff !== 0) {
        const sInv = bitInvMin.rangeSum(pL, segL - 1);
        curSum += diff * sInv;
        bitMax.rangeAdd(pL, segL - 1, diff);
      }
      segL = pL;
    }
    maxL[maxTop] = segL;
    maxV[maxTop] = x;
    maxTop++;
    bitMax.rangeAdd(r, r, x);

    segL = r;
    while (minTop > 0 && minV[minTop - 1] >= x) {
      minTop--;
      const pL = minL[minTop];
      const oldMn = minV[minTop];
      const diffInv = invX - 1 / oldMn;
      if (diffInv !== 0) {
        const sMax = bitMax.rangeSum(pL, segL - 1);
        curSum += diffInv * sMax;
        bitInvMin.rangeAdd(pL, segL - 1, diffInv);
      }
      segL = pL;
    }
    minL[minTop] = segL;
    minV[minTop] = x;
    minTop++;
    bitInvMin.rangeAdd(r, r, invX);

    curSum += 1;
    ans += curSum;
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
      if (line.trim()) out.push(sumOfExtremumRatiosII(JSON.parse(line)).toFixed(5));
    }
    console.log(out.join('\n'));
  } else {
    const tests = [
      [[1, 3, 2], 10.5],
      [[3, 7], 4.333333333333333],
      [[6, 6, 6, 6, 6], 15]
    ];
    for (let i = 0; i < tests.length; i++) {
      const got = sumOfExtremumRatiosII(tests[i][0]);
      const ok = Math.abs(got - tests[i][1]) <= 1e-5;
      console.log(`Test ${i + 1}: ${ok ? 'PASS' : 'FAIL'} (got ${got}, expected ${tests[i][1]})`);
    }
  }
}

module.exports = sumOfExtremumRatiosII;
