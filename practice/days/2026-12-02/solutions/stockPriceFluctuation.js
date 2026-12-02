var StockPrice = function() {
    this.prices = new Map();
    this.maxTs = 0;
    this.minHeap = [];
    this.maxHeap = [];
};

StockPrice.prototype._push = function(heap, item, isMax) {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
        const p = (i - 1) >> 1;
        if (isMax ? heap[p][0] >= heap[i][0] : heap[p][0] <= heap[i][0]) break;
        const tmp = heap[p];
        heap[p] = heap[i];
        heap[i] = tmp;
        i = p;
    }
};

StockPrice.prototype._pop = function(heap, isMax) {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
        heap[0] = last;
        let i = 0;
        const n = heap.length;
        while (true) {
            const l = (i << 1) + 1;
            const r = l + 1;
            let best = i;
            if (l < n && (isMax ? heap[l][0] > heap[best][0] : heap[l][0] < heap[best][0])) best = l;
            if (r < n && (isMax ? heap[r][0] > heap[best][0] : heap[r][0] < heap[best][0])) best = r;
            if (best === i) break;
            const tmp = heap[i];
            heap[i] = heap[best];
            heap[best] = tmp;
            i = best;
        }
    }
    return top;
};

StockPrice.prototype.update = function(timestamp, price) {
    if (timestamp > this.maxTs) this.maxTs = timestamp;
    this.prices.set(timestamp, price);
    this._push(this.minHeap, [price, timestamp], false);
    this._push(this.maxHeap, [price, timestamp], true);
};

StockPrice.prototype.current = function() {
    return this.prices.get(this.maxTs);
};

StockPrice.prototype.maximum = function() {
    while (this.prices.get(this.maxHeap[0][1]) !== this.maxHeap[0][0]) {
        this._pop(this.maxHeap, true);
    }
    return this.maxHeap[0][0];
};

StockPrice.prototype.minimum = function() {
    while (this.prices.get(this.minHeap[0][1]) !== this.minHeap[0][0]) {
        this._pop(this.minHeap, false);
    }
    return this.minHeap[0][0];
};
