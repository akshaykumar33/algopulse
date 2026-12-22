var lengthAfterTransformations = function(s, t, nums) {
    const MOD = 1000000007n;
    const K = 26;

    function matMul(a, b) {
        const c = new Array(K);
        for (let i = 0; i < K; i++) {
            const row = new Array(K).fill(0n);
            c[i] = row;
            for (let k = 0; k < K; k++) {
                const aik = a[i][k];
                if (aik === 0n) continue;
                const bk = b[k];
                for (let j = 0; j < K; j++) {
                    if (bk[j] !== 0n) {
                        row[j] = (row[j] + aik * bk[j]) % MOD;
                    }
                }
            }
        }
        return c;
    }

    let base = new Array(K);
    for (let i = 0; i < K; i++) base[i] = new Array(K).fill(0n);
    for (let i = 0; i < K; i++) {
        for (let d = 1; d <= nums[i]; d++) {
            base[(i + d) % K][i] = 1n;
        }
    }

    let res = new Array(K);
    for (let i = 0; i < K; i++) {
        res[i] = new Array(K).fill(0n);
        res[i][i] = 1n;
    }

    let exp = t;
    while (exp > 0) {
        if (exp & 1) res = matMul(res, base);
        exp = Math.floor(exp / 2);
        if (exp > 0) base = matMul(base, base);
    }

    const cnt = new Array(K).fill(0n);
    for (let i = 0; i < s.length; i++) {
        cnt[s.charCodeAt(i) - 97] += 1n;
    }

    let ans = 0n;
    for (let j = 0; j < K; j++) {
        let sum = 0n;
        const row = res[j];
        for (let i = 0; i < K; i++) {
            if (cnt[i] !== 0n && row[i] !== 0n) {
                sum = (sum + row[i] * cnt[i]) % MOD;
            }
        }
        ans = (ans + sum) % MOD;
    }
    return Number(ans);
};
