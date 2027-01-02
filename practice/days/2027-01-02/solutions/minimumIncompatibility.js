var minimumIncompatibility = function(nums, k) {
    const n = nums.length;
    const sz = n / k;
    const freq = new Int32Array(n + 1);
    let minAll = n;
    let maxAll = 1;
    for (let i = 0; i < n; i++) {
        const v = nums[i];
        freq[v]++;
        if (freq[v] > k) return -1;
        if (v < minAll) minAll = v;
        if (v > maxAll) maxAll = v;
    }
    if (sz === 1) return 0;
    if (k === 1) return maxAll - minAll;

    nums.sort((a, b) => a - b);
    const total = 1 << n;
    const INF = 1e9;
    const dp = new Int32Array(total);
    dp.fill(INF);
    dp[0] = 0;

    const groups = Array.from({ length: n }, () => []);
    const dfs = (start, lsb, mask, count, usedVals) => {
        if (count === sz) {
            groups[lsb].push(mask, nums[start] - nums[lsb]);
            return;
        }
        for (let i = start + 1; i < n; i++) {
            const bit = 1 << nums[i];
            if ((usedVals & bit) !== 0) continue;
            dfs(i, lsb, mask | (1 << i), count + 1, usedVals | bit);
        }
    };

    for (let i = 0; i < n; i++) {
        dfs(i, i, 1 << i, 1, 1 << nums[i]);
    }

    for (let mask = 0; mask < total - 1; mask++) {
        const cur = dp[mask];
        if (cur === INF) continue;
        const inv = (~mask) & (total - 1);
        const lsbBit = inv & -inv;
        const lsb = 31 - Math.clz32(lsbBit);
        const list = groups[lsb];
        for (let j = 0; j < list.length; j += 2) {
            const sub = list[j];
            if ((mask & sub) === 0) {
                const next = mask | sub;
                const val = cur + list[j + 1];
                if (val < dp[next]) dp[next] = val;
            }
        }
    }

    return dp[total - 1] === INF ? -1 : dp[total - 1];
};
