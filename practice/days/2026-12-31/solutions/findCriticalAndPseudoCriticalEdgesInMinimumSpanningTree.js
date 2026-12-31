var findCriticalAndPseudoCriticalEdges = function(n, edges) {
    const m = edges.length;
    const sorted = edges.map((e, idx) => [e[0], e[1], e[2], idx]);
    sorted.sort((a, b) => a[2] - b[2]);

    class DSU {
        constructor(size) {
            this.parent = new Int32Array(size);
            this.rank = new Int32Array(size);
            this.comps = size;
            for (let i = 0; i < size; i++) this.parent[i] = i;
        }
        find(x) {
            let root = x;
            while (this.parent[root] !== root) root = this.parent[root];
            while (this.parent[x] !== root) {
                const next = this.parent[x];
                this.parent[x] = root;
                x = next;
            }
            return root;
        }
        union(a, b) {
            let ra = this.find(a);
            let rb = this.find(b);
            if (ra === rb) return false;
            if (this.rank[ra] < this.rank[rb]) {
                this.parent[ra] = rb;
            } else if (this.rank[ra] > this.rank[rb]) {
                this.parent[rb] = ra;
            } else {
                this.parent[rb] = ra;
                this.rank[ra]++;
            }
            this.comps--;
            return true;
        }
    }

    const mstWeight = (skipIdx, forceIdx) => {
        const dsu = new DSU(n);
        let weight = 0;
        if (forceIdx !== -1) {
            const e = sorted[forceIdx];
            if (dsu.union(e[0], e[1])) weight += e[2];
        }
        for (let i = 0; i < m; i++) {
            if (i === skipIdx || i === forceIdx) continue;
            const e = sorted[i];
            if (dsu.union(e[0], e[1])) weight += e[2];
        }
        return dsu.comps === 1 ? weight : Infinity;
    };

    const base = mstWeight(-1, -1);
    const critical = [];
    const pseudo = [];
    for (let i = 0; i < m; i++) {
        if (mstWeight(i, -1) > base) {
            critical.push(sorted[i][3]);
        } else if (mstWeight(-1, i) === base) {
            pseudo.push(sorted[i][3]);
        }
    }
    return [critical, pseudo];
};
