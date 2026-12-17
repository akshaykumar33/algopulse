var maximizeXorAndXor = function(nums) {
    const n = nums.length;
    const totalMask = (1 << n) - 1;
    let ans = 0;
    const basis = new Int32Array(31);
    for (let bMask = 0; bMask <= totalMask; bMask++) {
        let andVal = bMask === 0 ? 0 : -1;
        let remXor = 0;
        for (let i = 0; i < n; i++) {
            if ((bMask >> i) & 1) {
                andVal = andVal === -1 ? nums[i] : (andVal & nums[i]);
            } else {
                remXor ^= nums[i];
            }
        }
        if (andVal === -1) andVal = 0;
        basis.fill(0);
        const invX = ~remXor;
        for (let i = 0; i < n; i++) {
            if (!((bMask >> i) & 1)) {
                let v = nums[i] & invX;
                for (let b = 30; b >= 0; b--) {
                    if ((v >> b) & 1) {
                        if (basis[b] === 0) {
                            basis[b] = v;
                            break;
                        }
                        v ^= basis[b];
                    }
                }
            }
        }
        let maxHalf = 0;
        for (let b = 30; b >= 0; b--) {
            if ((maxHalf ^ basis[b]) > maxHalf) {
                maxHalf ^= basis[b];
            }
        }
        const cur = andVal + remXor + 2 * maxHalf;
        if (cur > ans) ans = cur;
    }
    return ans;
};
