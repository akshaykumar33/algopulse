var minimumTimeRequired = function(jobs, k) {
    const n = jobs.length;
    const sorted = jobs.slice().sort((a, b) => b - a);
    if (k === n) return sorted[0];
    let sum = 0;
    for (let i = 0; i < n; i++) sum += sorted[i];
    if (k === 1) return sum;

    const work = new Int32Array(k);
    const can = (limit) => {
        work.fill(0);
        const dfs = (idx) => {
            if (idx === n) return true;
            const cur = sorted[idx];
            for (let j = 0; j < k; j++) {
                if (work[j] + cur <= limit) {
                    let dup = false;
                    for (let p = 0; p < j; p++) {
                        if (work[p] === work[j]) {
                            dup = true;
                            break;
                        }
                    }
                    if (dup) continue;
                    work[j] += cur;
                    if (dfs(idx + 1)) return true;
                    work[j] -= cur;
                    if (work[j] === 0 || work[j] + cur === limit) return false;
                }
            }
            return false;
        };
        return dfs(0);
    };

    let lo = sorted[0];
    let hi = sum;
    while (lo < hi) {
        const mid = lo + ((hi - lo) >> 1);
        if (can(mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
};
