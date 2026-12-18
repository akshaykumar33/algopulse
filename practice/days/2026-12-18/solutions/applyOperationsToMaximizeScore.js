var maximumScore = function(nums, k) {
    const MOD = 1000000007n;
    const n = nums.length;
    let mx = 0;
    for (const x of nums) if (x > mx) mx = x;
    const spf = new Int32Array(mx + 1);
    for (let i = 2; i <= mx; i++) {
        if (spf[i] === 0) {
            for (let j = i; j <= mx; j += i) spf[j] = i;
        }
    }
    const score = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        let x = nums[i], cnt = 0;
        while (x > 1) {
            const p = spf[x];
            cnt++;
            while (x % p === 0) x /= p;
        }
        score[i] = cnt;
    }
    const left = new Int32Array(n).fill(-1);
    const right = new Int32Array(n).fill(n);
    const st = [];
    for (let i = 0; i < n; i++) {
        while (st.length > 0 && score[st[st.length - 1]] < score[i]) {
            right[st.pop()] = i;
        }
        if (st.length > 0) left[i] = st[st.length - 1];
        st.push(i);
    }
    const idx = Array.from({ length: n }, (_, i) => i);
    idx.sort((a, b) => nums[b] - nums[a]);
    function modPow(a, b) {
        let res = 1n;
        a %= MOD;
        while (b > 0n) {
            if (b & 1n) res = (res * a) % MOD;
            a = (a * a) % MOD;
            b >>= 1n;
        }
        return res;
    }
    let ans = 1n, rem = BigInt(k);
    for (const i of idx) {
        if (rem === 0n) break;
        const cnt = BigInt(i - left[i]) * BigInt(right[i] - i);
        const take = cnt < rem ? cnt : rem;
        ans = (ans * modPow(BigInt(nums[i]), take)) % MOD;
        rem -= take;
    }
    return Number(ans);
};
