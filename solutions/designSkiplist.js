var Skiplist = function() {
    this.maxLevel = 16;
    this.level = 1;
    this.head = { val: -1, next: new Array(this.maxLevel).fill(null) };
    this.update = new Array(this.maxLevel);
};

Skiplist.prototype.randomLevel = function() {
    let lvl = 1;
    while (lvl < this.maxLevel && Math.random() < 0.5) {
        lvl++;
    }
    return lvl;
};

Skiplist.prototype.search = function(target) {
    let cur = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
        while (cur.next[i] !== null && cur.next[i].val < target) {
            cur = cur.next[i];
        }
    }
    cur = cur.next[0];
    return cur !== null && cur.val === target;
};

Skiplist.prototype.add = function(num) {
    const update = this.update;
    let cur = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
        while (cur.next[i] !== null && cur.next[i].val < num) {
            cur = cur.next[i];
        }
        update[i] = cur;
    }
    const lvl = this.randomLevel();
    if (lvl > this.level) {
        for (let i = this.level; i < lvl; i++) {
            update[i] = this.head;
        }
        this.level = lvl;
    }
    const node = { val: num, next: new Array(lvl).fill(null) };
    for (let i = 0; i < lvl; i++) {
        node.next[i] = update[i].next[i];
        update[i].next[i] = node;
    }
};

Skiplist.prototype.erase = function(num) {
    const update = this.update;
    let cur = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
        while (cur.next[i] !== null && cur.next[i].val < num) {
            cur = cur.next[i];
        }
        update[i] = cur;
    }
    cur = cur.next[0];
    if (cur === null || cur.val !== num) return false;
    for (let i = 0; i < this.level; i++) {
        if (update[i].next[i] !== cur) break;
        update[i].next[i] = cur.next[i];
    }
    while (this.level > 1 && this.head.next[this.level - 1] === null) {
        this.level--;
    }
    return true;
};
