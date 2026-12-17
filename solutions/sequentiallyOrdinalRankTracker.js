var SORTracker = function() {
    this.left = [];
    this.right = [];
    this.k = 0;
};

SORTracker.prototype._cmp = function(a, b) {
    if (a[0] !== b[0]) return b[0] - a[0];
    return a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0;
};

SORTracker.prototype._pushLeft = function(item) {
    const h = this.left;
    h.push(item);
    let i = h.length - 1;
    while (i > 0) {
        const p = (i - 1) >> 1;
        if (this._cmp(h[p], h[i]) >= 0) break;
        const t = h[p]; h[p] = h[i]; h[i] = t;
        i = p;
    }
};

SORTracker.prototype._popLeft = function() {
    const h = this.left;
    const top = h[0];
    const last = h.pop();
    if (h.length > 0) {
        h[0] = last;
        let i = 0, n = h.length;
        while (true) {
            let s = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && this._cmp(h[l], h[s]) > 0) s = l;
            if (r < n && this._cmp(h[r], h[s]) > 0) s = r;
            if (s === i) break;
            const t = h[i]; h[i] = h[s]; h[s] = t;
            i = s;
        }
    }
    return top;
};

SORTracker.prototype._pushRight = function(item) {
    const h = this.right;
    h.push(item);
    let i = h.length - 1;
    while (i > 0) {
        const p = (i - 1) >> 1;
        if (this._cmp(h[p], h[i]) <= 0) break;
        const t = h[p]; h[p] = h[i]; h[i] = t;
        i = p;
    }
};

SORTracker.prototype._popRight = function() {
    const h = this.right;
    const top = h[0];
    const last = h.pop();
    if (h.length > 0) {
        h[0] = last;
        let i = 0, n = h.length;
        while (true) {
            let s = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && this._cmp(h[l], h[s]) < 0) s = l;
            if (r < n && this._cmp(h[r], h[s]) < 0) s = r;
            if (s === i) break;
            const t = h[i]; h[i] = h[s]; h[s] = t;
            i = s;
        }
    }
    return top;
};

SORTracker.prototype.add = function(name, score) {
    const item = [score, name];
    this._pushLeft(item);
    this._pushRight(this._popLeft());
    if (this.left.length < this.k + 1) {
        this._pushLeft(this._popRight());
    }
};

SORTracker.prototype.get = function() {
    const res = this.left[0][1];
    this.k++;
    if (this.right.length > 0) {
        this._pushLeft(this._popRight());
    }
    return res;
};
