var minSwapsCouples = function(row) {
    const n = row.length >> 1;
    const parent = new Int32Array(n);
    for (let i = 0; i < n; i++) parent[i] = i;
    function find(x) {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
    let comps = n;
    for (let i = 0; i < row.length; i += 2) {
        const a = find(row[i] >> 1);
        const b = find(row[i + 1] >> 1);
        if (a !== b) {
            parent[a] = b;
            comps--;
        }
    }
    return n - comps;
};
