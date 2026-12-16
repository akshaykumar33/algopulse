var MKAverage = function(m, k) {
  this.m = m;
  this.k = k;
  this.q = new Int32Array(m);
  this.head = 0;
  this.size = 0;
  this.MAX = 100001;
  this.cntBit = new Int32Array(this.MAX + 1);
  this.sumBit = new Float64Array(this.MAX + 1);
  this.totalSum = 0;
};

MKAverage.prototype.addElement = function(num) {
  if (this.size === this.m) {
    const old = this.q[this.head];
    this.totalSum -= old;
    for (let i = old; i <= this.MAX; i += i & -i) {
      this.cntBit[i]--;
      this.sumBit[i] -= old;
    }
  } else {
    this.size++;
  }
  this.q[this.head] = num;
  this.head = (this.head + 1) % this.m;
  this.totalSum += num;
  for (let i = num; i <= this.MAX; i += i & -i) {
    this.cntBit[i]++;
    this.sumBit[i] += num;
  }
};

MKAverage.prototype._kthSum = function(target) {
  let idx = 0, curCnt = 0, curSum = 0;
  for (let p = 1 << 16; p > 0; p >>= 1) {
    const nxt = idx + p;
    if (nxt <= this.MAX && curCnt + this.cntBit[nxt] < target) {
      idx = nxt;
      curCnt += this.cntBit[nxt];
      curSum += this.sumBit[nxt];
    }
  }
  const rem = target - curCnt;
  return curSum + rem * (idx + 1);
};

MKAverage.prototype.calculateMKAverage = function() {
  if (this.size < this.m) return -1;
  const low = this._kthSum(this.k);
  const high = this._kthSum(this.m - this.k);
  return Math.floor((high - low) / (this.m - 2 * this.k));
};
