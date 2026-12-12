var MedianFinder = function() {
    this.lo = [];
    this.hi = [];
};

MedianFinder.prototype._pushLo = function(val) {
    const h = this.lo;
    h.push(val);
    let i = h.length - 1;
    while (i > 0) {
        const p = (i - 1) >> 1;
        if (h[p] >= h[i]) break;
        const t = h[p];
        h[p] = h[i];
        h[i] = t;
        i = p;
    }
};

MedianFinder.prototype._popLo = function() {
    const h = this.lo;
    const top = h[0];
    const last = h.pop();
    if (h.length > 0) {
        h[0] = last;
        let i = 0;
        const n = h.length;
        while (true) {
            let b = i;
            const l = 2 * i + 1;
            const r = 2 * i + 2;
            if (l < n && h[l] > h[b]) b = l;
            if (r < n && h[r] > h[b]) b = r;
            if (b === i) break;
            const t = h[i];
            h[i] = h[b];
            h[b] = t;
            i = b;
        }
    }
    return top;
};

MedianFinder.prototype._pushHi = function(val) {
    const h = this.hi;
    h.push(val);
    let i = h.length - 1;
    while (i > 0) {
        const p = (i - 1) >> 1;
        if (h[p] <= h[i]) break;
        const t = h[p];
        h[p] = h[i];
        h[i] = t;
        i = p;
    }
};

MedianFinder.prototype._popHi = function() {
    const h = this.hi;
    const top = h[0];
    const last = h.pop();
    if (h.length > 0) {
        h[0] = last;
        let i = 0;
        const n = h.length;
        while (true) {
            let b = i;
            const l = 2 * i + 1;
            const r = 2 * i + 2;
            if (l < n && h[l] < h[b]) b = l;
            if (r < n && h[r] < h[b]) b = r;
            if (b === i) break;
            const t = h[i];
            h[i] = h[b];
            h[b] = t;
            i = b;
        }
    }
    return top;
};

MedianFinder.prototype.addNum = function(num) {
    this._pushLo(num);
    this._pushHi(this._popLo());
    if (this.hi.length > this.lo.length) {
        this._pushLo(this._popHi());
    }
};

MedianFinder.prototype.findMedian = function() {
    if (this.lo.length > this.hi.length) return this.lo[0];
    return (this.lo[0] + this.hi[0]) / 2;
};
