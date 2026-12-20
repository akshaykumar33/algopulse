var maximumScore = function(nums, k) {
    const n = nums.length;
    if (n <= 1) return 0;
    let mxIdx = 0;
    for (let i = 1; i < n; i++) {
        if (nums[i] > nums[mxIdx]) mxIdx = i;
    }
    const solveLinear = (start) => {
        const NEG = -1e16;
        let dp0 = new Float64Array(k + 1).fill(0);
        let dpP = new Float64Array(k + 1).fill(NEG);
        let dpM = new Float64Array(k + 1).fill(NEG);
        let ndp0 = new Float64Array(k + 1);
        let ndpP = new Float64Array(k + 1);
        let ndpM = new Float64Array(k + 1);
        for (let idx = 0; idx < n; idx++) {
            const x = nums[(start + idx) % n];
            ndp0[0] = 0;
            ndpP[0] = NEG;
            ndpM[0] = NEG;
            for (let t = 1; t <= k; t++) {
                let c0 = dp0[t];
                const fp = dpP[t] - x;
                const fm = dpM[t] + x;
                if (fp > c0) c0 = fp;
                if (fm > c0) c0 = fm;
                if (ndp0[t - 1] > c0) c0 = ndp0[t - 1];
                ndp0[t] = c0;
                let cP = dpP[t];
                const op = dp0[t - 1] + x;
                if (op > cP) cP = op;
                ndpP[t] = cP;
                let cM = dpM[t];
                const om = dp0[t - 1] - x;
                if (om > cM) cM = om;
                ndpM[t] = cM;
            }
            const t0 = dp0; dp0 = ndp0; ndp0 = t0;
            const tP = dpP; dpP = ndpP; ndpP = tP;
            const tM = dpM; dpM = ndpM; ndpM = tM;
        }
        return dp0[k];
    };
    const r1 = solveLinear(mxIdx);
    const r2 = solveLinear((mxIdx + 1) % n);
    return r1 > r2 ? r1 : r2;
};
