var TreeAncestor = function(n, parent) {
    let log = 1;
    while ((1 << log) <= n) log++;
    this.log = log;
    this.up = Array.from({ length: log }, () => {
        const arr = new Int32Array(n);
        arr.fill(-1);
        return arr;
    });
    for (let i = 0; i < n; i++) {
        this.up[0][i] = parent[i];
    }
    for (let j = 1; j < log; j++) {
        const prev = this.up[j - 1];
        const cur = this.up[j];
        for (let i = 0; i < n; i++) {
            const p = prev[i];
            if (p !== -1) cur[i] = prev[p];
        }
    }
};

TreeAncestor.prototype.getKthAncestor = function(node, k) {
    for (let j = 0; j < this.log; j++) {
        if ((k >> j) & 1) {
            node = this.up[j][node];
            if (node === -1) return -1;
        }
    }
    return node;
};
