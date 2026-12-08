var TaskManager = function(tasks) {
  this.map = new Map();
  this.hP = [];
  this.hT = [];
  for (let i = 0; i < tasks.length; i++) {
    this.add(tasks[i][0], tasks[i][1], tasks[i][2]);
  }
};

TaskManager.prototype._better = function(i, j) {
  if (this.hP[i] !== this.hP[j]) return this.hP[i] > this.hP[j];
  return this.hT[i] > this.hT[j];
};

TaskManager.prototype._swap = function(i, j) {
  const tp = this.hP[i];
  const tt = this.hT[i];
  this.hP[i] = this.hP[j];
  this.hT[i] = this.hT[j];
  this.hP[j] = tp;
  this.hT[j] = tt;
};

TaskManager.prototype._push = function(p, t) {
  let i = this.hT.length;
  this.hP.push(p);
  this.hT.push(t);
  while (i > 0) {
    const par = (i - 1) >> 1;
    if (this._better(i, par)) {
      this._swap(i, par);
      i = par;
    } else break;
  }
};

TaskManager.prototype._pop = function() {
  const n = this.hT.length;
  if (n === 0) return -1;
  const topT = this.hT[0];
  const lp = this.hP.pop();
  const lt = this.hT.pop();
  if (n > 1) {
    this.hP[0] = lp;
    this.hT[0] = lt;
    let i = 0;
    const len = this.hT.length;
    while (true) {
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      let b = i;
      if (l < len && this._better(l, b)) b = l;
      if (r < len && this._better(r, b)) b = r;
      if (b === i) break;
      this._swap(i, b);
      i = b;
    }
  }
  return topT;
};

TaskManager.prototype.add = function(userId, taskId, priority) {
  this.map.set(taskId, [userId, priority]);
  this._push(priority, taskId);
};

TaskManager.prototype.edit = function(taskId, newPriority) {
  const cur = this.map.get(taskId);
  cur[1] = newPriority;
  this._push(newPriority, taskId);
};

TaskManager.prototype.rmv = function(taskId) {
  this.map.delete(taskId);
};

TaskManager.prototype.execTop = function() {
  while (this.hT.length > 0) {
    const p = this.hP[0];
    const tid = this._pop();
    const cur = this.map.get(tid);
    if (cur !== undefined && cur[1] === p) {
      this.map.delete(tid);
      return cur[0];
    }
  }
  return -1;
};
