var SummaryRanges = function() {
  this.seen = new Set();
  this.startToEnd = new Map();
  this.endToStart = new Map();
  this.cached = null;
};

SummaryRanges.prototype.addNum = function(value) {
  if (this.seen.has(value)) return;
  this.seen.add(value);
  this.cached = null;

  const left = this.endToStart.get(value - 1);
  const right = this.startToEnd.get(value + 1);

  if (left !== undefined && right !== undefined) {
    this.endToStart.delete(value - 1);
    this.startToEnd.delete(value + 1);
    this.startToEnd.set(left, right);
    this.endToStart.set(right, left);
  } else if (left !== undefined) {
    this.endToStart.delete(value - 1);
    this.startToEnd.set(left, value);
    this.endToStart.set(value, left);
  } else if (right !== undefined) {
    this.startToEnd.delete(value + 1);
    this.startToEnd.set(value, right);
    this.endToStart.set(right, value);
  } else {
    this.startToEnd.set(value, value);
    this.endToStart.set(value, value);
  }
};

SummaryRanges.prototype.getIntervals = function() {
  if (this.cached !== null) return this.cached;
  const res = [];
  for (const [s, e] of this.startToEnd.entries()) {
    res.push([s, e]);
  }
  res.sort((a, b) => a[0] - b[0]);
  this.cached = res;
  return res;
};
