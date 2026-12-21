var RandomizedCollection = function() {
    this.arr = [];
    this.idxMap = new Map();
};

RandomizedCollection.prototype.insert = function(val) {
    let set = this.idxMap.get(val);
    const notPresent = !set || set.size === 0;
    if (!set) {
        set = new Set();
        this.idxMap.set(val, set);
    }
    set.add(this.arr.length);
    this.arr.push(val);
    return notPresent;
};

RandomizedCollection.prototype.remove = function(val) {
    const set = this.idxMap.get(val);
    if (!set || set.size === 0) return false;
    const idx = set.values().next().value;
    set.delete(idx);
    const lastIdx = this.arr.length - 1;
    const lastVal = this.arr[lastIdx];
    if (idx !== lastIdx) {
        this.arr[idx] = lastVal;
        const lastSet = this.idxMap.get(lastVal);
        lastSet.delete(lastIdx);
        lastSet.add(idx);
    }
    this.arr.pop();
    return true;
};

RandomizedCollection.prototype.getRandom = function() {
    return this.arr[Math.floor(Math.random() * this.arr.length)];
};
