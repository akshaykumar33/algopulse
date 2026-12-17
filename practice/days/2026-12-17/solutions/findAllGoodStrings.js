var findGoodStrings = function(n, s1, s2, evil) {
    const m = evil.length;
    const MOD = 1000000007;
    const lps = new Int32Array(m);
    for (let i = 1, len = 0; i < m; ) {
        if (evil[i] === evil[len]) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    const nextState = Array.from({ length: m }, () => new Int32Array(26));
    for (let j = 0; j < m; j++) {
        for (let c = 0; c < 26; c++) {
            const ch = String.fromCharCode(97 + c);
            let k = j;
            while (k > 0 && evil[k] !== ch) k = lps[k - 1];
            if (evil[k] === ch) k++;
            nextState[j][c] = k;
        }
    }
    const memo = new Int32Array(n * m * 4).fill(-1);
    function dfs(pos, matched, lo, hi) {
        if (matched === m) return 0;
        if (pos === n) return 1;
        const key = ((pos * m + matched) << 2) | (lo << 1) | hi;
        if (memo[key] !== -1) return memo[key];
        const minC = lo ? s1.charCodeAt(pos) - 97 : 0;
        const maxC = hi ? s2.charCodeAt(pos) - 97 : 25;
        let res = 0;
        for (let c = minC; c <= maxC; c++) {
            const nm = nextState[matched][c];
            const nlo = lo && c === minC ? 1 : 0;
            const nhi = hi && c === maxC ? 1 : 0;
            res = (res + dfs(pos + 1, nm, nlo, nhi)) % MOD;
        }
        return memo[key] = res;
    }
    return dfs(0, 0, 1, 1);
};
