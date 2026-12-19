var subarrayMajority = function(nums, queries) {
    const n = nums.length;
    const q = queries.length;
    const vals = Array.from(new Set(nums)).sort((a, b) => a - b);
    const map = new Map();
    for (let i = 0; i < vals.length; i++) map.set(vals[i], i);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = map.get(nums[i]);
    const m = vals.length;
    const B = Math.max(1, Math.floor(Math.sqrt(n)));
    const blocks = Math.floor((n - 1) / B) + 1;
    const byBlock = Array.from({ length: blocks }, () => []);
    for (let i = 0; i < q; i++) {
        byBlock[(queries[i][0] / B) | 0].push(i);
    }
    const cnt = new Int32Array(m);
    const ans = new Array(q).fill(-1);
    for (let b = 0; b < blocks; b++) {
        const list = byBlock[b];
        if (list.length === 0) continue;
        list.sort((i, j) => queries[i][1] - queries[j][1]);
        const blockEnd = Math.min(n - 1, (b + 1) * B - 1);
        let R = blockEnd + 1;
        let maxF = 0, bestV = 0;
        const touched = [];
        for (const qi of list) {
            const ql = queries[qi][0], qr = queries[qi][1], th = queries[qi][2];
            if (qr <= blockEnd) {
                let lf = 0, lv = 0;
                for (let i = ql; i <= qr; i++) {
                    const v = a[i];
                    const f = ++cnt[v];
                    if (f > lf || (f === lf && v < lv)) { lf = f; lv = v; }
                }
                if (lf >= th) ans[qi] = vals[lv];
                for (let i = ql; i <= qr; i++) cnt[a[i]] = 0;
                continue;
            }
            while (R <= qr) {
                const v = a[R++];
                const f = ++cnt[v];
                touched.push(v);
                if (f > maxF || (f === maxF && v < bestV)) { maxF = f; bestV = v; }
            }
            const savedF = maxF, savedV = bestV;
            for (let i = ql; i <= blockEnd; i++) {
                const v = a[i];
                const f = ++cnt[v];
                if (f > maxF || (f === maxF && v < bestV)) { maxF = f; bestV = v; }
            }
            if (maxF >= th) ans[qi] = vals[bestV];
            for (let i = ql; i <= blockEnd; i++) cnt[a[i]]--;
            maxF = savedF;
            bestV = savedV;
        }
        for (let i = 0; i < touched.length; i++) cnt[touched[i]] = 0;
    }
    return ans;
};
