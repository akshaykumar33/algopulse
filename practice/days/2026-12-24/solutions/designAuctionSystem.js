var AuctionSystem = function() {
    this.items = new Map();
};

AuctionSystem.prototype._get = function(itemId) {
    let entry = this.items.get(itemId);
    if (!entry) {
        entry = { bids: new Map(), hb: [], hu: [] };
        this.items.set(itemId, entry);
    }
    return entry;
};

AuctionSystem.prototype._push = function(entry, bid, user) {
    const hb = entry.hb;
    const hu = entry.hu;
    let i = hb.length;
    hb.push(bid);
    hu.push(user);
    while (i > 0) {
        const p = (i - 1) >> 1;
        if (hb[p] > bid || (hb[p] === bid && hu[p] > user)) break;
        hb[i] = hb[p];
        hu[i] = hu[p];
        i = p;
    }
    hb[i] = bid;
    hu[i] = user;
};

AuctionSystem.prototype._pop = function(entry) {
    const hb = entry.hb;
    const hu = entry.hu;
    const n = hb.length - 1;
    const lastB = hb.pop();
    const lastU = hu.pop();
    if (n === 0) return;
    let i = 0;
    while (true) {
        let l = (i << 1) + 1;
        if (l >= n) break;
        let best = l;
        const r = l + 1;
        if (r < n && (hb[r] > hb[l] || (hb[r] === hb[l] && hu[r] > hu[l]))) best = r;
        if (lastB > hb[best] || (lastB === hb[best] && lastU > hu[best])) break;
        hb[i] = hb[best];
        hu[i] = hu[best];
        i = best;
    }
    hb[i] = lastB;
    hu[i] = lastU;
};

AuctionSystem.prototype.addBid = function(userId, itemId, bidAmount) {
    const entry = this._get(itemId);
    entry.bids.set(userId, bidAmount);
    this._push(entry, bidAmount, userId);
};

AuctionSystem.prototype.updateBid = function(userId, itemId, newAmount) {
    const entry = this.items.get(itemId);
    entry.bids.set(userId, newAmount);
    this._push(entry, newAmount, userId);
};

AuctionSystem.prototype.removeBid = function(userId, itemId) {
    const entry = this.items.get(itemId);
    entry.bids.delete(userId);
};

AuctionSystem.prototype.getHighestBidder = function(itemId) {
    const entry = this.items.get(itemId);
    if (!entry || entry.bids.size === 0) return -1;
    const hb = entry.hb;
    const hu = entry.hu;
    const bids = entry.bids;
    while (hb.length > 0) {
        const b = hb[0];
        const u = hu[0];
        if (bids.get(u) === b) return u;
        this._pop(entry);
    }
    return -1;
};
