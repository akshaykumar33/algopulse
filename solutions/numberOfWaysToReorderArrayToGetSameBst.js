var numOfWays = function(nums) {
    const MOD = 1000000007n;
    const n = nums.length;
    const comb = Array.from({ length: n + 1 }, () => new BigInt64Array(n + 1));
    for (let i = 0; i <= n; i++) {
        comb[i][0] = 1n;
        comb[i][i] = 1n;
        for (let j = 1; j < i; j++) {
            comb[i][j] = (comb[i - 1][j - 1] + comb[i - 1][j]) % MOD;
        }
    }

    const dfs = (arr) => {
        const len = arr.length;
        if (len <= 2) return 1n;
        const root = arr[0];
        const left = [];
        const right = [];
        for (let i = 1; i < len; i++) {
            if (arr[i] < root) left.push(arr[i]);
            else right.push(arr[i]);
        }
        const lw = dfs(left);
        const rw = dfs(right);
        return (((comb[len - 1][left.length] * lw) % MOD) * rw) % MOD;
    };

    return Number((dfs(nums) - 1n + MOD) % MOD);
};
