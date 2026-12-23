var longestGoodSubsequence = function(nums) {
    const n = nums.length;
    const cache = new Map();
    function modPow(base, exp, mod) {
        let res = 1;
        base %= mod;
        while (exp > 0) {
            if (exp & 1) res = (res * base) % mod;
            base = (base * base) % mod;
            exp = Math.floor(exp / 2);
        }
        return res;
    }
    function isPrime(x) {
        if (x < 2) return false;
        if ((x & 1) === 0) return x === 2;
        if (x % 3 === 0) return x === 3;
        if (x % 5 === 0) return x === 5;
        if (x % 7 === 0) return x === 7;
        if (x % 11 === 0) return x === 11;
        if (x % 13 === 0) return x === 13;
        const cached = cache.get(x);
        if (cached !== undefined) return cached;
        let d = x - 1;
        let s = 0;
        while ((d & 1) === 0) {
            d = Math.floor(d / 2);
            s++;
        }
        const bases = [2, 7, 61];
        for (let b = 0; b < bases.length; b++) {
            const a = bases[b];
            if (a >= x) continue;
            let t = modPow(a, d, x);
            if (t === 1 || t === x - 1) continue;
            let comp = true;
            for (let r = 1; r < s; r++) {
                t = (t * t) % x;
                if (t === x - 1) {
                    comp = false;
                    break;
                }
            }
            if (comp) {
                cache.set(x, false);
                return false;
            }
        }
        cache.set(x, true);
        return true;
    }
    const dp = new Int32Array(n);
    dp.fill(1);
    let ans = 1;
    for (let i = 1; i < n; i++) {
        const vi = nums[i];
        let best = 1;
        for (let j = 0; j < i; j++) {
            if (dp[j] + 1 > best) {
                const diff = vi >= nums[j] ? vi - nums[j] : nums[j] - vi;
                if (isPrime(diff)) {
                    best = dp[j] + 1;
                }
            }
        }
        dp[i] = best;
        if (best > ans) ans = best;
    }
    return ans;
};
