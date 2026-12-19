var maxGCDScore = function(nums, k) {
    const n = nums.length;
    function gcd(a, b) {
        while (b !== 0) { const t = a % b; a = b; b = t; }
        return a;
    }
    const p2 = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        let x = nums[i], c = 0;
        while ((x & 1) === 0) { c++; x >>= 1; }
        p2[i] = c;
    }
    let ans = 0;
    for (let l = 0; l < n; l++) {
        let g = 0;
        let minP = 1e9, cntMin = 0;
        for (let r = l; r < n; r++) {
            g = gcd(g, nums[r]);
            if (p2[r] < minP) { minP = p2[r]; cntMin = 1; }
            else if (p2[r] === minP) cntMin++;
            const len = r - l + 1;
            const mult = cntMin <= k ? g * 2 : g;
            const cand = mult * len;
            if (cand > ans) ans = cand;
        }
    }
    return ans;
};
