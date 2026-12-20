var earliestAndLatest = function(n, firstPlayer, secondPlayer) {
    const memo = new Map();

    function dp(m, f, s) {
        if (f + s === m + 1) return [1, 1];
        if (f + s > m + 1) {
            const nf = m + 1 - s;
            const ns = m + 1 - f;
            f = nf;
            s = ns;
        }
        const key = (m << 10) | (f << 5) | s;
        if (memo.has(key)) return memo.get(key);

        const nextM = (m + 1) >> 1;
        let earliest = 100;
        let latest = 0;

        if (s <= nextM) {
            for (let i = 0; i < f; i++) {
                for (let j = 0; j < s - f; j++) {
                    const res = dp(nextM, i + 1, i + j + 2);
                    if (res[0] < earliest) earliest = res[0];
                    if (res[1] > latest) latest = res[1];
                }
            }
        } else {
            const sPrime = m + 1 - s;
            const mid = (m - 2 * sPrime + 1) >> 1;
            for (let i = 0; i < f; i++) {
                for (let j = 0; j < sPrime - f; j++) {
                    const res = dp(nextM, i + 1, i + j + mid + 2);
                    if (res[0] < earliest) earliest = res[0];
                    if (res[1] > latest) latest = res[1];
                }
            }
        }

        const ans = [earliest + 1, latest + 1];
        memo.set(key, ans);
        return ans;
    }

    return dp(n, firstPlayer, secondPlayer);
};
