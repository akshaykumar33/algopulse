var countRoutes = function(locations, start, finish, fuel) {
    const MOD = 1000000007;
    const n = locations.length;
    const dp = Array.from({ length: fuel + 1 }, () => new Int32Array(n));
    dp[fuel][start] = 1;

    for (let f = fuel; f >= 1; f--) {
        const row = dp[f];
        for (let i = 0; i < n; i++) {
            const ways = row[i];
            if (ways === 0) continue;
            const li = locations[i];
            for (let j = 0; j < n; j++) {
                if (j === i) continue;
                const cost = Math.abs(li - locations[j]);
                if (cost <= f) {
                    const nf = f - cost;
                    let val = dp[nf][j] + ways;
                    if (val >= MOD) val -= MOD;
                    dp[nf][j] = val;
                }
            }
        }
    }

    let ans = 0;
    for (let f = 0; f <= fuel; f++) {
        ans += dp[f][finish];
        if (ans >= MOD) ans -= MOD;
    }
    return ans;
};
