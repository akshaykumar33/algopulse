var Solution = function(n, blacklist) {
    this.m = n - blacklist.length;
    this.map = new Map();
    const blackRight = new Set();
    for (let i = 0; i < blacklist.length; i++) {
        if (blacklist[i] >= this.m) {
            blackRight.add(blacklist[i]);
        }
    }
    let cur = this.m;
    for (let i = 0; i < blacklist.length; i++) {
        const b = blacklist[i];
        if (b < this.m) {
            while (blackRight.has(cur)) cur++;
            this.map.set(b, cur);
            cur++;
        }
    }
};

Solution.prototype.pick = function() {
    const r = Math.floor(Math.random() * this.m);
    return this.map.has(r) ? this.map.get(r) : r;
};
