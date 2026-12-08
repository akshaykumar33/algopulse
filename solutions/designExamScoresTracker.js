var ExamTracker = function() {
  this.times = [];
  this.pref = [0];
};

ExamTracker.prototype.record = function(time, score) {
  this.times.push(time);
  this.pref.push(this.pref[this.pref.length - 1] + score);
};

ExamTracker.prototype.totalScore = function(startTime, endTime) {
  const ts = this.times;
  let lo = 0;
  let hi = ts.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (ts[mid] < startTime) lo = mid + 1;
    else hi = mid;
  }
  const l = lo;
  lo = 0;
  hi = ts.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (ts[mid] <= endTime) lo = mid + 1;
    else hi = mid;
  }
  return this.pref[lo] - this.pref[l];
};
