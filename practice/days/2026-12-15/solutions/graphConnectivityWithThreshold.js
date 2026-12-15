var areConnected = function(n, threshold, queries) {
    const parent = new Int32Array(n + 1);
    const size = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    const union = (a, b) => {
        let ra = find(a);
        let rb = find(b);
        if (ra === rb) return;
        if (size[ra] < size[rb]) {
            const tmp = ra;
            ra = rb;
            rb = tmp;
        }
        parent[rb] = ra;
        size[ra] += size[rb];
    };
    for (let z = threshold + 1; z <= n; z++) {
        for (let m = z + z; m <= n; m += z) {
            union(z, m);
        }
    }
    const res = new Array(queries.length);
    for (let i = 0; i < queries.length; i++) {
        res[i] = find(queries[i][0]) === find(queries[i][1]);
    }
    return res;
};
