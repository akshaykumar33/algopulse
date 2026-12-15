var maxHappyGroups = function(batchSize, groups) {
    const cnt = new Int32Array(batchSize);
    for (let i = 0; i < groups.length; i++) {
        cnt[groups[i] % batchSize]++;
    }
    let ans = cnt[0];
    cnt[0] = 0;
    for (let r = 1; r * 2 < batchSize; r++) {
        const opp = batchSize - r;
        const pairs = cnt[r] < cnt[opp] ? cnt[r] : cnt[opp];
        ans += pairs;
        cnt[r] -= pairs;
        cnt[opp] -= pairs;
    }
    if (batchSize % 2 === 0) {
        const h = batchSize / 2;
        const pairs = cnt[h] >> 1;
        ans += pairs;
        cnt[h] -= pairs * 2;
    }
    const memo = new Map();
    const dfs = (rem) => {
        let key = 0;
        for (let r = 1; r < batchSize; r++) {
            key = key * 32 + cnt[r];
        }
        if (key === 0) return 0;
        const cached = memo.get(key);
        if (cached !== undefined) return cached;
        let best = 0;
        const add = rem === 0 ? 1 : 0;
        for (let r = 1; r < batchSize; r++) {
            if (cnt[r] > 0) {
                cnt[r]--;
                const v = add + dfs((rem + r) % batchSize);
                if (v > best) best = v;
                cnt[r]++;
            }
        }
        memo.set(key, best);
        return best;
    };
    return ans + dfs(0);
};
