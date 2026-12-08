var DataStream = function(value, k) {
  this.val = value;
  this.k = k;
  this.streak = 0;
};

DataStream.prototype.consec = function(num) {
  if (num === this.val) this.streak++;
  else this.streak = 0;
  return this.streak >= this.k;
};
