var MovieRentingSystem = function(n, entries) {
    this.S = 300005;
    this.M = 10001;
    this.SM = this.S * this.M;
    this.priceMap = new Map();
    this.rented = new Set();
    this.avail = new Map();
    this.rentedHeap = [];

    for (let i = 0; i < entries.length; i++) {
        const shop = entries[i][0];
        const movie = entries[i][1];
        const price = entries[i][2];
        const key = shop * this.M + movie;
        this.priceMap.set(key, price);
        let h = this.avail.get(movie);
        if (!h) {
            h = [];
            this.avail.set(movie, h);
        }
        this._push(h, price * this.S + shop);
    }
};

MovieRentingSystem.prototype._push = function(h, v) {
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

MovieRentingSystem.prototype._pop = function(h) {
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

MovieRentingSystem.prototype.search = function(movie) {
    const h = this.avail.get(movie);
    if (!h) return [];
    const S = this.S;
    const M = this.M;
    const res = [];
    const restore = [];
    let lastCode = -1;
    while (h.length > 0 && res.length < 5) {
        const code = this._pop(h);
        if (code === lastCode) continue;
        const shop = code % S;
        const key = shop * M + movie;
        if (!this.rented.has(key)) {
            res.push(shop);
            restore.push(code);
            lastCode = code;
        }
    }
    for (let i = 0; i < restore.length; i++) {
        this._push(h, restore[i]);
    }
    return res;
};

MovieRentingSystem.prototype.rent = function(shop, movie) {
    const key = shop * this.M + movie;
    this.rented.add(key);
    const price = this.priceMap.get(key);
    this._push(this.rentedHeap, price * this.SM + key);
};

MovieRentingSystem.prototype.drop = function(shop, movie) {
    const key = shop * this.M + movie;
    this.rented.delete(key);
    const price = this.priceMap.get(key);
    this._push(this.avail.get(movie), price * this.S + shop);
};

MovieRentingSystem.prototype.report = function() {
    const h = this.rentedHeap;
    const SM = this.SM;
    const M = this.M;
    const res = [];
    const restore = [];
    let lastCode = -1;
    while (h.length > 0 && res.length < 5) {
        const code = this._pop(h);
        if (code === lastCode) continue;
        const key = code % SM;
        if (this.rented.has(key)) {
            const movie = key % M;
            const shop = (key - movie) / M;
            res.push([shop, movie]);
            restore.push(code);
            lastCode = code;
        }
    }
    for (let i = 0; i < restore.length; i++) {
        this._push(h, restore[i]);
    }
    return res;
};
