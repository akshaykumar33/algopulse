var magicalSum = function(m, k, nums) {
    const MOD = 1000000007n;
    const n = nums.length;
    const comb = Array.from({ length: m + 1 }, () => new Array(m + 1).fill(0n));
    for (let i = 0; i <= m; i++) {
        comb[i][0] = 1n;
        for (let j = 1; j <= i; j++) comb[i][j] = (comb[i - 1][j - 1] + comb[i - 1][j]) % MOD;
    }
    function popcnt(x) {
        let c = 0;
        while (x > 0) { c += x & 1; x >>= 1; }
        return c;
    }
    let dp = new Map();
    dp.set(0, 1n);
    const enc = (used, carry, bits) => (used * 32 + carry) * 32 + bits;
    for (let i = 0; i < n; i++) {
        const ndp = new Map();
        const x = BigInt(nums[i]);
        const pows = new Array(m + 1).fill(1n);
        for (let c = 1; c <= m; c++) pows[c] = (pows[c - 1] * x) % MOD;
        for (const [key, val] of dp) {
            const bits = key % 32;
            const rem = (key / 32) | 0;
            const carry = rem % 32;
            const used = (rem / 32) | 0;
            for (let take = 0; take <= m - used; take++) {
                const nUsed = used + take;
                const sum = carry + take;
                const nBits = bits + (sum & 1);
                if (nBits > k) continue;
                const nCarry = sum >> 1;
                const nk = enc(nUsed, nCarry, nBits);
                const add = (((val * comb[m - used][take]) % MOD) * pows[take]) % MOD;
                ndp.set(nk, ((ndp.get(nk) || 0n) + add) % MOD);
            }
        }
        dp = ndp;
    }
    let ans = 0n;
    for (const [key, val] of dp) {
        const bits = key % 32;
        const rem = (key / 32) | 0;
        const carry = rem % 32;
        const used = (rem / 32) | 0;
        if (used === m && bits + popcnt(carry) === k) {
            ans = (ans + val) % MOD;
        }
    }
    return Number(ans);
};
