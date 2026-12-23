var sumDecoded = function(nums) {
    const MOD = 1000000007n;
    const modPow = (base, exp) => {
        let res = 1n;
        let b = base % MOD;
        let e = exp;
        while (e > 0n) {
            if (e & 1n) res = (res * b) % MOD;
            b = (b * b) % MOD;
            e >>= 1n;
        }
        return res;
    };
    let ans = 0n;
    for (let i = 0; i < nums.length; i++) {
        const num = nums[i];
        const w = num % 10;
        const d = Math.floor(num / 10);
        const s = String(d);
        const x = BigInt(s.slice(0, w));
        const y = BigInt(s.slice(w));
        ans += modPow(x, y);
        if (ans >= MOD) ans -= MOD;
    }
    return Number(ans);
};
