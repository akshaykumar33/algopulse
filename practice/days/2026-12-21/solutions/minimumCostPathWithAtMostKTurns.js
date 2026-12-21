var minCost = function(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    if (m === 1 && n === 1) return grid[0][0];
    const INF = 0x3fffffff;
    const sz = m * n;

    let pR = new Int32Array(sz).fill(INF);
    let pL = new Int32Array(sz).fill(INF);
    let pD = new Int32Array(sz).fill(INF);
    let pU = new Int32Array(sz).fill(INF);

    let cR = new Int32Array(sz).fill(INF);
    let cL = new Int32Array(sz).fill(INF);
    let cD = new Int32Array(sz).fill(INF);
    let cU = new Int32Array(sz).fill(INF);

    if (n > 1) {
        pR[1] = grid[0][0] + grid[0][1];
        for (let c = 2; c < n; c++) pR[c] = pR[c - 1] + grid[0][c];
    }
    if (m > 1) {
        pD[n] = grid[0][0] + grid[1][0];
        for (let r = 2; r < m; r++) pD[r * n] = pD[(r - 1) * n] + grid[r][0];
    }

    const end = sz - 1;
    let ans = Math.min(pR[end], pL[end], pD[end], pU[end]);

    for (let t = 1; t <= k; t++) {
        cR.fill(INF);
        cL.fill(INF);
        cD.fill(INF);
        cU.fill(INF);

        for (let r = 0; r < m; r++) {
            const base = r * n;
            let best = INF;
            for (let c = 1; c < n; c++) {
                const prev = base + c - 1;
                const turnIn = Math.min(pL[prev], pD[prev], pU[prev]);
                if (turnIn < best) best = turnIn;
                if (best < INF) {
                    best += grid[r][c];
                    cR[base + c] = best;
                }
            }
            best = INF;
            for (let c = n - 2; c >= 0; c--) {
                const prev = base + c + 1;
                const turnIn = Math.min(pR[prev], pD[prev], pU[prev]);
                if (turnIn < best) best = turnIn;
                if (best < INF) {
                    best += grid[r][c];
                    cL[base + c] = best;
                }
            }
        }

        for (let c = 0; c < n; c++) {
            let best = INF;
            for (let r = 1; r < m; r++) {
                const prev = (r - 1) * n + c;
                const turnIn = Math.min(pR[prev], pL[prev], pU[prev]);
                if (turnIn < best) best = turnIn;
                if (best < INF) {
                    best += grid[r][c];
                    cD[r * n + c] = best;
                }
            }
            best = INF;
            for (let r = m - 2; r >= 0; r--) {
                const prev = (r + 1) * n + c;
                const turnIn = Math.min(pR[prev], pL[prev], pD[prev]);
                if (turnIn < best) best = turnIn;
                if (best < INF) {
                    best += grid[r][c];
                    cU[r * n + c] = best;
                }
            }
        }

        const cand = Math.min(cR[end], cL[end], cD[end], cU[end]);
        if (cand < ans) ans = cand;

        let tmp;
        tmp = pR; pR = cR; cR = tmp;
        tmp = pL; pL = cL; cL = tmp;
        tmp = pD; pD = cD; cD = tmp;
        tmp = pU; pU = cU; cU = tmp;
    }

    return ans >= INF ? -1 : ans;
};
