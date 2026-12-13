var canCross = function(stones) {
    const n = stones.length;
    if (stones[1] !== 1) return false;
    if (n === 2) return true;
    for (let i = 1; i < n; i++) {
        if (stones[i] - stones[i - 1] > i) return false;
    }
    const posMap = new Map();
    for (let i = 0; i < n; i++) {
        posMap.set(stones[i], i);
    }
    const dp = Array.from({ length: n }, () => new Set());
    dp[1].add(1);
    const target = stones[n - 1];
    for (let i = 1; i < n - 1; i++) {
        const pos = stones[i];
        const jumps = dp[i];
        for (const k of jumps) {
            for (let step = k - 1; step <= k + 1; step++) {
                if (step <= 0) continue;
                const nextPos = pos + step;
                if (nextPos === target) return true;
                const idx = posMap.get(nextPos);
                if (idx !== undefined) {
                    dp[idx].add(step);
                }
            }
        }
    }
    return dp[n - 1].size > 0;
};
