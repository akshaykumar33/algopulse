var count = function(num1, num2, min_sum, max_sum) {
    const MOD = 1000000007;
    const solve = (s) => {
        const len = s.length;
        const memo = Array.from({ length: len }, () => new Int32Array(max_sum + 1).fill(-1));
        const dfs = (pos, sum, tight) => {
            if (sum > max_sum) return 0;
            if (pos === len) return sum >= min_sum ? 1 : 0;
            if (!tight && memo[pos][sum] !== -1) return memo[pos][sum];
            const limit = tight ? s.charCodeAt(pos) - 48 : 9;
            let res = 0;
            for (let d = 0; d <= limit; d++) {
                res += dfs(pos + 1, sum + d, tight && d === limit);
                if (res >= MOD) res -= MOD;
            }
            if (!tight) memo[pos][sum] = res;
            return res;
        };
        return dfs(0, 0, true);
    };
    const dec = (BigInt(num1) - 1n).toString();
    const ans = solve(num2) - solve(dec);
    return ans < 0 ? ans + MOD : ans;
};
