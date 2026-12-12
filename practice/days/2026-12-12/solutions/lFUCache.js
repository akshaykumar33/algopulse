var LFUCache = function(capacity) {
    this.cap = capacity;
    this.size = 0;
    this.minFreq = 0;
    this.keyMap = new Map();
    this.freqMap = new Map();
};

LFUCache.prototype._add = function(freq, node) {
    let list = this.freqMap.get(freq);
    if (!list) {
        const head = { key: -1, val: -1, freq: 0, prev: null, next: null };
        const tail = { key: -1, val: -1, freq: 0, prev: null, next: null };
        head.next = tail;
        tail.prev = head;
        list = { head, tail, len: 0 };
        this.freqMap.set(freq, list);
    }
    const first = list.head.next;
    node.prev = list.head;
    node.next = first;
    list.head.next = node;
    first.prev = node;
    list.len++;
};

LFUCache.prototype._remove = function(node) {
    const list = this.freqMap.get(node.freq);
    node.prev.next = node.next;
    node.next.prev = node.prev;
    node.prev = null;
    node.next = null;
    list.len--;
    if (list.len === 0) {
        this.freqMap.delete(node.freq);
        if (this.minFreq === node.freq) this.minFreq++;
    }
};

LFUCache.prototype._touch = function(node) {
    this._remove(node);
    node.freq++;
    this._add(node.freq, node);
};

LFUCache.prototype.get = function(key) {
    const node = this.keyMap.get(key);
    if (!node) return -1;
    this._touch(node);
    return node.val;
};

LFUCache.prototype.put = function(key, value) {
    if (this.cap === 0) return;
    const node = this.keyMap.get(key);
    if (node) {
        node.val = value;
        this._touch(node);
        return;
    }
    if (this.size === this.cap) {
        const minList = this.freqMap.get(this.minFreq);
        const lru = minList.tail.prev;
        this._remove(lru);
        this.keyMap.delete(lru.key);
        this.size--;
    }
    const newNode = { key, val: value, freq: 1, prev: null, next: null };
    this.keyMap.set(key, newNode);
    this._add(1, newNode);
    this.minFreq = 1;
    this.size++;
};
