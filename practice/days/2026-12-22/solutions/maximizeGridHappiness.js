var getMaxGridHappiness = function(m, n, introvertsCount, extrovertsCount) {
    if (m < n) {
        const tmp = m;
        m = n;
        n = tmp;
    }
    const pow3 = new Int32Array(n + 1);
    pow3[0] = 1;
    for (let i = 1; i <= n; i++) pow3[i] = pow3[i - 1] * 3;
    const maxMask = pow3[n];
    const high = pow3[n - 1];
    const total = m * n;
    const stateSize = (introvertsCount + 1) * (extrovertsCount + 1) * maxMask;
    const memo = new Int32Array(total * stateSize);
    memo.fill(-1);

    const delta = [
        0, 0, 0,
        0, -60, -10,
        0, -10, 40
    ];

    const strideEc = maxMask;
    const strideIc = (extrovertsCount + 1) * strideEc;

    function dfs(pos, ic, ec, mask) {
        if (pos === total || (ic === 0 && ec === 0)) return 0;
        const idx = pos * stateSize + ic * strideIc + ec * strideEc + mask;
        if (memo[idx] !== -1) return memo[idx];

        const col = pos % n;
        const up = Math.floor(mask / high);
        const left = col > 0 ? mask % 3 : 0;
        const base = (mask % high) * 3;

        let best = dfs(pos + 1, ic, ec, base);

        if (ic > 0) {
            const gain = 120 + delta[3 + up] + delta[3 + left];
            const val = gain + dfs(pos + 1, ic - 1, ec, base + 1);
            if (val > best) best = val;
        }
        if (ec > 0) {
            const gain = 40 + delta[6 + up] + delta[6 + left];
            const val = gain + dfs(pos + 1, ic, ec - 1, base + 2);
            if (val > best) best = val;
        }

        memo[idx] = best;
        return best;
    }

    return dfs(0, introvertsCount, extrovertsCount, 0);
};
