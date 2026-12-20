var countNoZeroPairs = function(n) {
    const digits = [];
    let x = n;
    while (x > 0) {
        digits.push(x % 10);
        x = Math.floor(x / 10);
    }
    const len = digits.length;
    const memo = new Float64Array(len * 8).fill(-1);

    function dfs(pos, carry, doneA, doneB) {
        if (pos === len) return carry === 0 ? 1 : 0;
        const idx = (pos << 3) | (carry << 2) | (doneA << 1) | doneB;
        if (memo[idx] !== -1) return memo[idx];

        let res = 0;
        const target = digits[pos];
        const aEnd = doneA ? 0 : 9;
        const bEnd = doneB ? 0 : 9;
        const aStart = doneA ? 0 : (pos > 0 ? 0 : 1);
        const bStart = doneB ? 0 : (pos > 0 ? 0 : 1);

        for (let da = aStart; da <= aEnd; da++) {
            const nda = doneA || da === 0 ? 1 : 0;
            for (let db = bStart; db <= bEnd; db++) {
                const s = da + db + carry;
                if (s % 10 === target) {
                    const ndb = doneB || db === 0 ? 1 : 0;
                    res += dfs(pos + 1, s >= 10 ? 1 : 0, nda, ndb);
                }
            }
        }

        memo[idx] = res;
        return res;
    }

    return dfs(0, 0, 0, 0);
};
