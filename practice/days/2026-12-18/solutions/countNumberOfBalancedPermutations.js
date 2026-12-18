var countBalancedPermutations = function(num) {
    const MOD = 1000000007n;
    const n = num.length;
    const cnt = new Int32Array(10);
    let totalSum = 0;
    for (let i = 0; i < n; i++) {
        const d = num.charCodeAt(i) - 48;
        cnt[d]++;
        totalSum += d;
    }
    if (totalSum & 1) return 0;
    const targetSum = totalSum >> 1;
    const evenCnt = (n + 1) >> 1;
    const oddCnt = n >> 1;
    const fact = new Array(n + 1).fill(1n);
    const invFact = new Array(n + 1).fill(1n);
    for (let i = 1; i <= n; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
    function modPow(a, b) {
        let res = 1n;
        while (b > 0n) {
            if (b & 1n) res = (res * a) % MOD;
            a = (a * a) % MOD;
            b >>= 1n;
        }
        return res;
    }
    invFact[n] = modPow(fact[n], MOD - 2n);
    for (let i = n - 1; i >= 0; i--) invFact[i] = (invFact[i + 1] * BigInt(i + 1)) % MOD;
    let dp = Array.from({ length: evenCnt + 1 }, () => new BigInt64Array(targetSum + 1));
    dp[0][0] = 1n;
    for (let d = 0; d <= 9; d++) {
        const c = cnt[d];
        if (c === 0) continue;
        const ndp = Array.from({ length: evenCnt + 1 }, () => new BigInt64Array(targetSum + 1));
        for (let e = 0; e <= evenCnt; e++) {
            for (let s = 0; s <= targetSum; s++) {
                const cur = dp[e][s];
                if (cur === 0n) continue;
                for (let take = 0; take <= c && e + take <= evenCnt && s + take * d <= targetSum; take++) {
                    const ways = (invFact[take] * invFact[c - take]) % MOD;
                    ndp[e + take][s + take * d] = (ndp[e + take][s + take * d] + cur * ways) % MOD;
                }
            }
        }
        dp = ndp;
    }
    const ans = (((dp[evenCnt][targetSum] * fact[evenCnt]) % MOD) * fact[oddCnt]) % MOD;
    return Number(ans);
};
