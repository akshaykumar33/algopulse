var countNumbers = function(l, r, b) {
    const MOD = 1000000007;
    const B = BigInt(b);
    function toBase(x) {
        if (x === 0n) return [0];
        const res = [];
        while (x > 0n) {
            res.push(Number(x % B));
            x /= B;
        }
        return res.reverse();
    }
    function count(x) {
        if (x < 0n) return 0;
        const d = toBase(x);
        const len = d.length;
        const memo = new Int32Array(len * b * 2).fill(-1);
        function dfs(pos, last, tight) {
            if (pos === len) return 1;
            const key = (pos * b + last) * 2 + tight;
            if (memo[key] !== -1) return memo[key];
            const lim = tight ? d[pos] : b - 1;
            let res = 0;
            for (let dig = last; dig <= lim; dig++) {
                res = (res + dfs(pos + 1, dig, tight && dig === lim ? 1 : 0)) % MOD;
            }
            return memo[key] = res;
        }
        return dfs(0, 0, 1);
    }
    return (count(BigInt(r)) - count(BigInt(l) - 1n) + MOD) % MOD;
};
