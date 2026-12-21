var xorAfterQueries = function(nums, queries) {
    const MOD = 1000000007;
    const n = nums.length;
    const B = Math.max(1, Math.floor(Math.sqrt(n)));

    const mulMod = (a, b) => {
        const ah = a >>> 16;
        const al = a & 65535;
        return (((ah * b) % MOD) * 65536 + al * b) % MOD;
    };

    const modPow = (base, exp) => {
        let res = 1;
        let b = base % MOD;
        let e = exp;
        while (e > 0) {
            if (e & 1) res = mulMod(res, b);
            b = mulMod(b, b);
            e >>>= 1;
        }
        return res;
    };

    let maxV = 1;
    for (let i = 0; i < queries.length; i++) {
        if (queries[i][3] > maxV) maxV = queries[i][3];
    }
    const invCache = new Uint32Array(maxV + 1);
    const getInv = (v) => {
        if (invCache[v] === 0) invCache[v] = modPow(v, MOD - 2);
        return invCache[v];
    };

    const arr = new Uint32Array(n);
    for (let i = 0; i < n; i++) arr[i] = nums[i];

    const buckets = new Array(B + 1);
    for (let i = 0; i < queries.length; i++) {
        const q = queries[i];
        const l = q[0], r = q[1], k = q[2], v = q[3];
        if (v === 1) continue;
        if (k > B) {
            for (let idx = l; idx <= r; idx += k) {
                arr[idx] = (arr[idx] * v) % MOD;
            }
        } else {
            if (!buckets[k]) buckets[k] = [];
            buckets[k].push(i);
        }
    }

    const diff = new Uint32Array(n);
    for (let k = 1; k <= B; k++) {
        const list = buckets[k];
        if (!list) continue;
        diff.fill(1);
        for (let p = 0; p < list.length; p++) {
            const q = queries[list[p]];
            const l = q[0], r = q[1], v = q[3];
            diff[l] = (diff[l] * v) % MOD;
            const last = l + Math.floor((r - l) / k) * k;
            const next = last + k;
            if (next < n) {
                diff[next] = mulMod(diff[next], getInv(v));
            }
        }
        for (let i = k; i < n; i++) {
            if (diff[i - k] !== 1) {
                diff[i] = mulMod(diff[i], diff[i - k]);
            }
        }
        for (let i = 0; i < n; i++) {
            if (diff[i] !== 1) {
                arr[i] = mulMod(arr[i], diff[i]);
            }
        }
    }

    let ans = 0;
    for (let i = 0; i < n; i++) ans ^= arr[i];
    return ans;
};
