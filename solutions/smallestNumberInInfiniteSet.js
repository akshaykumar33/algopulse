var SmallestInfiniteSet = function() {
  this.cur = 1;
  this.added = new Set();
};

SmallestInfiniteSet.prototype.popSmallest = function() {
  if (this.added.size > 0) {
    let min = Infinity;
    for (const v of this.added) {
      if (v < min) min = v;
    }
    this.added.delete(min);
    return min;
  }
  return this.cur++;
};

SmallestInfiniteSet.prototype.addBack = function(num) {
  if (num < this.cur) {
    this.added.add(num);
  }
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      const cmds = JSON.parse(lines[i]);
      const args = JSON.parse(lines[i + 1]);
      let obj = null;
      const res = [];
      for (let j = 0; j < cmds.length; j++) {
        if (cmds[j] === 'SmallestInfiniteSet') {
          obj = new SmallestInfiniteSet();
          res.push(null);
        } else if (cmds[j] === 'popSmallest') {
          res.push(obj.popSmallest());
        } else if (cmds[j] === 'addBack') {
          obj.addBack(args[j][0]);
          res.push(null);
        }
      }
      console.log(JSON.stringify(res));
    }
  }
}

module.exports = SmallestInfiniteSet;
