var BookMyShow = function(n, m) {
    this.n = n;
    this.m = m;
    this.start = 0;
    this.rem = new Int32Array(n);
    this.rem.fill(m);
    let size = 1;
    while (size < n) size <<= 1;
    this.size = size;
    this.maxTree = new Int32Array(size << 1);
    this.sumTree = new Float64Array(size << 1);
    for (let i = 0; i < n; i++) {
        this.maxTree[size + i] = m;
        this.sumTree[size + i] = m;
    }
    for (let i = size - 1; i >= 1; i--) {
        const l = i << 1;
        const r = l | 1;
        this.maxTree[i] = this.maxTree[l] > this.maxTree[r] ? this.maxTree[l] : this.maxTree[r];
        this.sumTree[i] = this.sumTree[l] + this.sumTree[r];
    }
};

BookMyShow.prototype.update = function(idx, val) {
    this.rem[idx] = val;
    let p = this.size + idx;
    this.maxTree[p] = val;
    this.sumTree[p] = val;
    for (p >>= 1; p >= 1; p >>= 1) {
        const l = p << 1;
        const r = l | 1;
        this.maxTree[p] = this.maxTree[l] > this.maxTree[r] ? this.maxTree[l] : this.maxTree[r];
        this.sumTree[p] = this.sumTree[l] + this.sumTree[r];
    }
};

BookMyShow.prototype.querySum = function(ql, qr) {
    let l = ql + this.size;
    let r = qr + this.size;
    let sum = 0;
    while (l <= r) {
        if (l & 1) sum += this.sumTree[l++];
        if (!(r & 1)) sum += this.sumTree[r--];
        l >>= 1;
        r >>= 1;
    }
    return sum;
};

BookMyShow.prototype.findFirst = function(node, nl, nr, k, maxRow) {
    if (nl > maxRow || this.maxTree[node] < k) return -1;
    if (nl === nr) return nl;
    const mid = (nl + nr) >> 1;
    const leftRes = this.findFirst(node << 1, nl, mid, k, maxRow);
    if (leftRes !== -1) return leftRes;
    return this.findFirst((node << 1) | 1, mid + 1, nr, k, maxRow);
};

BookMyShow.prototype.gather = function(k, maxRow) {
    if (maxRow < this.start || k > this.m) return [];
    const r = this.findFirst(1, 0, this.size - 1, k, maxRow);
    if (r === -1) return [];
    const c = this.m - this.rem[r];
    this.update(r, this.rem[r] - k);
    return [r, c];
};

BookMyShow.prototype.scatter = function(k, maxRow) {
    if (maxRow < this.start) return false;
    if (this.querySum(this.start, maxRow) < k) return false;
    let remK = k;
    while (remK > 0) {
        const r = this.start;
        const avail = this.rem[r];
        if (avail === 0) {
            this.start++;
            continue;
        }
        const take = remK < avail ? remK : avail;
        this.update(r, avail - take);
        remK -= take;
        if (avail === take) this.start++;
    }
    return true;
};
