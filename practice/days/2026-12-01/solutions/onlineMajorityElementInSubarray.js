var MajorityChecker = function(arr) {
  const n = arr.length;
  let sz = 1;
  while (sz < n) sz <<= 1;
  this.sz = sz;
  this.val = new Int32Array(2 * sz);
  this.cnt = new Int32Array(2 * sz);
  this.pos = new Map();
  for (let i = 0; i < n; i++) {
    const x = arr[i];
    this.val[sz + i] = x;
    this.cnt[sz + i] = 1;
    let list = this.pos.get(x);
    if (!list) {
      list = [];
      this.pos.set(x, list);
    }
    list.push(i);
  }
  for (let i = sz - 1; i >= 1; i--) {
    const l = i << 1;
    const r = l | 1;
    const vl = this.val[l], cl = this.cnt[l];
    const vr = this.val[r], cr = this.cnt[r];
    if (vl === vr) {
      this.val[i] = vl;
      this.cnt[i] = cl + cr;
    } else if (cl >= cr) {
      this.val[i] = vl;
      this.cnt[i] = cl - cr;
    } else {
      this.val[i] = vr;
      this.cnt[i] = cr - cl;
    }
  }
};

MajorityChecker.prototype.query = function(left, right, threshold) {
  let l = left + this.sz;
  let r = right + this.sz + 1;
  let cv = 0;
  let cc = 0;
  const merge = (v, c) => {
    if (c === 0) return;
    if (cv === v) cc += c;
    else if (cc >= c) cc -= c;
    else {
      cv = v;
      cc = c - cc;
    }
  };
  while (l < r) {
    if (l & 1) {
      merge(this.val[l], this.cnt[l]);
      l++;
    }
    if (r & 1) {
      r--;
      merge(this.val[r], this.cnt[r]);
    }
    l >>= 1;
    r >>= 1;
  }
  if (cc === 0 && cv === 0) return -1;
  const list = this.pos.get(cv);
  if (!list || list.length < threshold) return -1;
  let lo = 0, hi = list.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (list[mid] < left) lo = mid + 1;
    else hi = mid;
  }
  const lb = lo;
  lo = lb;
  hi = list.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (list[mid] <= right) lo = mid + 1;
    else hi = mid;
  }
  return (lo - lb) >= threshold ? cv : -1;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const [ops, args] = raw.split(/\r?\n/).filter(Boolean).map(l => JSON.parse(l));
    let obj = null;
    const res = [];
    for (let i = 0; i < ops.length; i++) {
      if (i === 0) {
        obj = new MajorityChecker(...args[0]);
        res.push(null);
      } else {
        const v = obj[ops[i]](...args[i]);
        res.push(v === undefined ? null : v);
      }
    }
    console.log(JSON.stringify(res));
  }
}
module.exports = MajorityChecker;
