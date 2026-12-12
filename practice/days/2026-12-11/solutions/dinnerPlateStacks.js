var DinnerPlates = function(capacity) {
    this.cap = capacity;
    this.stacks = [];
    this.heap = [];
};

DinnerPlates.prototype._pushHeap = function(v) {
    const h = this.heap;
    let i = h.length;
    h.push(v);
    while (i > 0) {
        const p = (i - 1) >> 1;
        if (h[p] <= h[i]) break;
        const t = h[p];
        h[p] = h[i];
        h[i] = t;
        i = p;
    }
};

DinnerPlates.prototype._popHeap = function() {
    const h = this.heap;
    const top = h[0];
    const last = h.pop();
    if (h.length > 0) {
        h[0] = last;
        let i = 0;
        const len = h.length;
        while (true) {
            const l = (i << 1) + 1;
            if (l >= len) break;
            const r = l + 1;
            let best = l;
            if (r < len && h[r] < h[l]) best = r;
            if (h[i] <= h[best]) break;
            const t = h[i];
            h[i] = h[best];
            h[best] = t;
            i = best;
        }
    }
    return top;
};

DinnerPlates.prototype.push = function(val) {
    const h = this.heap;
    const s = this.stacks;
    const cap = this.cap;
    while (h.length > 0 && (h[0] >= s.length || s[h[0]].length === cap)) {
        this._popHeap();
    }
    if (h.length === 0) {
        const idx = s.length;
        s.push([val]);
        if (cap > 1) this._pushHeap(idx);
    } else {
        const idx = h[0];
        s[idx].push(val);
        if (s[idx].length === cap) this._popHeap();
    }
};

DinnerPlates.prototype.pop = function() {
    const s = this.stacks;
    while (s.length > 0 && s[s.length - 1].length === 0) {
        s.pop();
    }
    if (s.length === 0) return -1;
    const idx = s.length - 1;
    const val = s[idx].pop();
    if (s[idx].length === this.cap - 1) this._pushHeap(idx);
    return val;
};

DinnerPlates.prototype.popAtStack = function(index) {
    const s = this.stacks;
    if (index < 0 || index >= s.length || s[index].length === 0) return -1;
    const val = s[index].pop();
    if (s[index].length === this.cap - 1) this._pushHeap(index);
    return val;
};
