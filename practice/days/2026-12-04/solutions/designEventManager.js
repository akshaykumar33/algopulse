var EventManager = function(events) {
  this.prio = new Map();
  this.heapId = [];
  this.heapPr = [];
  for (let i = 0; i < events.length; i++) {
    const id = events[i][0];
    const p = events[i][1];
    this.prio.set(id, p);
    this._push(id, p);
  }
};

EventManager.prototype._better = function(i, j) {
  if (this.heapPr[i] !== this.heapPr[j]) return this.heapPr[i] > this.heapPr[j];
  return this.heapId[i] < this.heapId[j];
};

EventManager.prototype._swap = function(i, j) {
  const tid = this.heapId[i];
  const tpr = this.heapPr[i];
  this.heapId[i] = this.heapId[j];
  this.heapPr[i] = this.heapPr[j];
  this.heapId[j] = tid;
  this.heapPr[j] = tpr;
};

EventManager.prototype._push = function(id, p) {
  let i = this.heapId.length;
  this.heapId.push(id);
  this.heapPr.push(p);
  while (i > 0) {
    const par = (i - 1) >> 1;
    if (this._better(i, par)) {
      this._swap(i, par);
      i = par;
    } else break;
  }
};

EventManager.prototype._pop = function() {
  const n = this.heapId.length;
  if (n === 0) return -1;
  const top = this.heapId[0];
  const lid = this.heapId.pop();
  const lpr = this.heapPr.pop();
  if (n > 1) {
    this.heapId[0] = lid;
    this.heapPr[0] = lpr;
    let i = 0;
    const len = this.heapId.length;
    while (true) {
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      let best = i;
      if (l < len && this._better(l, best)) best = l;
      if (r < len && this._better(r, best)) best = r;
      if (best === i) break;
      this._swap(i, best);
      i = best;
    }
  }
  return top;
};

EventManager.prototype.updatePriority = function(eventId, newPriority) {
  this.prio.set(eventId, newPriority);
  this._push(eventId, newPriority);
};

EventManager.prototype.pollHighest = function() {
  while (this.heapId.length > 0) {
    const p = this.heapPr[0];
    const id = this._pop();
    if (this.prio.get(id) === p) {
      this.prio.delete(id);
      return id;
    }
  }
  return -1;
};
