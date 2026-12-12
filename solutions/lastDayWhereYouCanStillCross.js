var latestDayToCross = function(row, col, cells) {
    const n = row * col;
    const top = n;
    const bot = n + 1;
    const parent = new Int32Array(n + 2);
    const size = new Int32Array(n + 2);
    for (let i = 0; i < n + 2; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    const land = new Uint8Array(n);
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    const unite = (a, b) => {
        a = find(a);
        b = find(b);
        if (a === b) return;
        if (size[a] < size[b]) {
            const t = a;
            a = b;
            b = t;
        }
        parent[b] = a;
        size[a] += size[b];
    };
    for (let d = n - 1; d >= 0; d--) {
        const r = cells[d][0] - 1;
        const c = cells[d][1] - 1;
        const id = r * col + c;
        land[id] = 1;
        if (r === 0) unite(id, top);
        if (r === row - 1) unite(id, bot);
        if (r > 0 && land[id - col]) unite(id, id - col);
        if (r + 1 < row && land[id + col]) unite(id, id + col);
        if (c > 0 && land[id - 1]) unite(id, id - 1);
        if (c + 1 < col && land[id + 1]) unite(id, id + 1);
        if (find(top) === find(bot)) return d;
    }
    return 0;
};
