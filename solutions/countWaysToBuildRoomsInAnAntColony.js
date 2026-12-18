var waysToBuildRooms = function(prevRoom) {
    const MOD = 1000000007n;
    const n = prevRoom.length;
    const adj = Array.from({ length: n }, () => []);
    for (let i = 1; i < n; i++) adj[prevRoom[i]].push(i);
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
    const size = new Int32Array(n);
    const dp = new Array(n).fill(1n);
    const stack = [[0, 0]];
    while (stack.length > 0) {
        const top = stack[stack.length - 1];
        const u = top[0];
        if (top[1] === 0) {
            top[1] = 1;
            for (const v of adj[u]) stack.push([v, 0]);
        } else {
            let sz = 1, ways = 1n;
            for (const v of adj[u]) {
                sz += size[v];
                ways = (((ways * dp[v]) % MOD) * invFact[size[v]]) % MOD;
            }
            size[u] = sz;
            dp[u] = (ways * fact[sz - 1]) % MOD;
            stack.pop();
        }
    }
    return Number(dp[0]);
};
