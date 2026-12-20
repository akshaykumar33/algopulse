var maxProfit = function(n, present, future, hierarchy, budget) {
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < hierarchy.length; i++) {
        adj[hierarchy[i][0] - 1].push(hierarchy[i][1] - 1);
    }
    const merge = (a, b) => {
        const res = new Int32Array(budget + 1);
        for (let i = 0; i <= budget; i++) {
            const ai = a[i];
            for (let j = 0; j + i <= budget; j++) {
                const v = ai + b[j];
                if (v > res[i + j]) res[i + j] = v;
            }
        }
        return res;
    };
    const dfs = (u) => {
        let skip = new Int32Array(budget + 1);
        let take = new Int32Array(budget + 1);
        const kids = adj[u];
        for (let k = 0; k < kids.length; k++) {
            const [c0, c1] = dfs(kids[k]);
            skip = merge(skip, c0);
            take = merge(take, c1);
        }
        const dp0 = new Int32Array(budget + 1);
        const dp1 = new Int32Array(budget + 1);
        const fullCost = present[u];
        const discCost = present[u] >> 1;
        const fullGain = future[u] - fullCost;
        const discGain = future[u] - discCost;
        for (let b = 0; b <= budget; b++) {
            let v0 = skip[b];
            if (b >= fullCost) {
                const c = take[b - fullCost] + fullGain;
                if (c > v0) v0 = c;
            }
            dp0[b] = v0;
            let v1 = skip[b];
            if (b >= discCost) {
                const c = take[b - discCost] + discGain;
                if (c > v1) v1 = c;
            }
            dp1[b] = v1;
        }
        return [dp0, dp1];
    };
    return dfs(0)[0][budget];
};
