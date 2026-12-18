var maxPartitionsAfterOperations = function(s, k) {
    const n = s.length;
    if (k === 26) return 1;
    const memo = new Map();
    function dp(i, mask, canChange) {
        if (i === n) return 1;
        const key = i * 54 + (canChange ? 27 : 0);
        const mKey = i + ',' + mask + ',' + canChange;
        if (memo.has(mKey)) return memo.get(mKey);
        const bit = 1 << (s.charCodeAt(i) - 97);
        const nmask = mask | bit;
        let pop = 0;
        for (let m = nmask; m; m &= m - 1) pop++;
        let res = pop > k ? 1 + dp(i + 1, bit, canChange) : dp(i + 1, nmask, canChange);
        if (canChange) {
            for (let c = 0; c < 26; c++) {
                const cb = 1 << c;
                if (cb === bit) continue;
                const cmask = mask | cb;
                let cpop = 0;
                for (let m = cmask; m; m &= m - 1) cpop++;
                const cand = cpop > k ? 1 + dp(i + 1, cb, false) : dp(i + 1, cmask, false);
                if (cand > res) res = cand;
            }
        }
        memo.set(mKey, res);
        return res;
    }
    return dp(0, 0, true);
};
