var RecentCounter = function() {
  this.q = [];
  this.head = 0;
};

RecentCounter.prototype.ping = function(t) {
  this.q.push(t);
  const limit = t - 3000;
  while (this.q[this.head] < limit) {
    this.head++;
  }
  return this.q.length - this.head;
};
