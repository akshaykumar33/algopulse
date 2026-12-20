var maxNumEdgesToRemove = function(n, edges) {
    const makeDSU = (sz) => {
        const parent = new Int32Array(sz + 1);
        const size = new Int32Array(sz + 1);
        for (let i = 1; i <= sz; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        return { parent, size, comps: sz };
    };
    const find = (dsu, x) => {
        const p = dsu.parent;
        let r = x;
        while (p[r] !== r) r = p[r];
        while (p[x] !== r) {
            const nx = p[x];
            p[x] = r;
            x = nx;
        }
        return r;
    };
    const unite = (dsu, a, b) => {
        let ra = find(dsu, a);
        let rb = find(dsu, b);
        if (ra === rb) return false;
        if (dsu.size[ra] < dsu.size[rb]) {
            const t = ra;
            ra = rb;
            rb = t;
        }
        dsu.parent[rb] = ra;
        dsu.size[ra] += dsu.size[rb];
        dsu.comps--;
        return true;
    };
    const alice = makeDSU(n);
    const bob = makeDSU(n);
    let used = 0;
    for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        if (e[0] === 3) {
            const ua = unite(alice, e[1], e[2]);
            const ub = unite(bob, e[1], e[2]);
            if (ua || ub) used++;
        }
    }
    for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        if (e[0] === 1) {
            if (unite(alice, e[1], e[2])) used++;
        } else if (e[0] === 2) {
            if (unite(bob, e[1], e[2])) used++;
        }
    }
    if (alice.comps !== 1 || bob.comps !== 1) return -1;
    return edges.length - used;
};
