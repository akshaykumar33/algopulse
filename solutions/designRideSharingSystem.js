var RideSharingSystem = function() {
  this.rq = [];
  this.dq = [];
  this.rh = 0;
  this.dh = 0;
  this.active = new Map();
  this.ver = 0;
};

RideSharingSystem.prototype.addRider = function(riderId) {
  const v = ++this.ver;
  this.active.set(riderId, v);
  this.rq.push([riderId, v]);
};

RideSharingSystem.prototype.addDriver = function(driverId) {
  this.dq.push(driverId);
};

RideSharingSystem.prototype.matchDriverWithRider = function() {
  while (this.rh < this.rq.length) {
    const [rid, v] = this.rq[this.rh];
    if (this.active.get(rid) === v) break;
    this.rh++;
  }
  if (this.rh >= this.rq.length || this.dh >= this.dq.length) return [-1, -1];
  const rid = this.rq[this.rh++][0];
  const did = this.dq[this.dh++];
  this.active.delete(rid);
  return [did, rid];
};

RideSharingSystem.prototype.cancelRider = function(riderId) {
  this.active.delete(riderId);
};
