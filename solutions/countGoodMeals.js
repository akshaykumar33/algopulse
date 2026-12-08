var countPairs = function(deliciousness) {
    const MOD = 1000000007;
    const map = new Map();
    let ans = 0;
    for (let i = 0; i < deliciousness.length; i++) {
        const x = deliciousness[i];
        for (let p = 1; p <= (1 << 21); p *= 2) {
            const cnt = map.get(p - x);
            if (cnt !== undefined) ans = (ans + cnt) % MOD;
        }
        map.set(x, (map.get(x) || 0) + 1);
    }
    return ans;
};
