var maximumAmount = function(coins) {
    const m = coins.length;
    const n = coins[0].length;
    const NEG = -1e9;
    const dp0 = new Int32Array(n).fill(NEG);
    const dp1 = new Int32Array(n).fill(NEG);
    const dp2 = new Int32Array(n).fill(NEG);
    for (let i = 0; i < m; i++) {
        const row = coins[i];
        for (let j = 0; j < n; j++) {
            const v = row[j];
            if (i === 0 && j === 0) {
                dp0[0] = v;
                dp1[0] = v < 0 ? 0 : v;
                dp2[0] = v < 0 ? 0 : v;
                continue;
            }
            const p0 = j > 0 && dp0[j - 1] > dp0[j] ? dp0[j - 1] : dp0[j];
            const p1 = j > 0 && dp1[j - 1] > dp1[j] ? dp1[j - 1] : dp1[j];
            const p2 = j > 0 && dp2[j - 1] > dp2[j] ? dp2[j - 1] : dp2[j];
            dp0[j] = p0 + v;
            if (v < 0) {
                const take1 = p1 + v;
                dp1[j] = p0 > take1 ? p0 : take1;
                const take2 = p2 + v;
                dp2[j] = p1 > take2 ? p1 : take2;
            } else {
                dp1[j] = p1 + v;
                dp2[j] = p2 + v;
            }
        }
    }
    return dp2[n - 1];
};
