var matrixRankTransform = function(matrix) {
    const m = matrix.length;
    const n = matrix[0].length;
    const total = m * n;
    const vals = new Int32Array(total);
    const idx = new Int32Array(total);
    for (let r = 0; r < m; r++) {
        const row = matrix[r];
        const base = r * n;
        for (let c = 0; c < n; c++) {
            const p = base + c;
            vals[p] = row[c];
            idx[p] = p;
        }
    }
    idx.sort((a, b) => vals[a] - vals[b]);
    const ans = Array.from({ length: m }, () => new Array(n));
    const rowMax = new Int32Array(m);
    const colMax = new Int32Array(n);
    const parent = new Int32Array(m + n);
    const rankMax = new Int32Array(m + n);
    for (let i = 0; i < m + n; i++) parent[i] = i;

    const find = (x) => {
        let r = x;
        while (parent[r] !== r) r = parent[r];
        while (parent[x] !== r) {
            const p = parent[x];
            parent[x] = r;
            x = p;
        }
        return r;
    };

    const touched = [];
    let i = 0;
    while (i < total) {
        const v = vals[idx[i]];
        let j = i;
        touched.length = 0;
        while (j < total && vals[idx[j]] === v) {
            const p = idx[j];
            const r = (p / n) | 0;
            const c = p - r * n;
            const u = r;
            const w = m + c;
            const ru = find(u);
            const rw = find(w);
            if (ru !== rw) {
                parent[ru] = rw;
            }
            touched.push(u, w);
            j++;
        }
        for (let k = i; k < j; k++) {
            const p = idx[k];
            const r = (p / n) | 0;
            const c = p - r * n;
            const root = find(r);
            const best = rowMax[r] > colMax[c] ? rowMax[r] : colMax[c];
            if (best > rankMax[root]) rankMax[root] = best;
        }
        for (let k = i; k < j; k++) {
            const p = idx[k];
            const r = (p / n) | 0;
            const c = p - r * n;
            const rk = rankMax[find(r)] + 1;
            ans[r][c] = rk;
            if (rk > rowMax[r]) rowMax[r] = rk;
            if (rk > colMax[c]) colMax[c] = rk;
        }
        for (let k = 0; k < touched.length; k++) {
            const u = touched[k];
            parent[u] = u;
            rankMax[u] = 0;
        }
        i = j;
    }
    return ans;
};
