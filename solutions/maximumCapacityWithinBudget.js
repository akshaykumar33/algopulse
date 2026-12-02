var maxCapacity = function(costs, capacity, budget) {
    const n = costs.length;
    const idx = new Int32Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    idx.sort((a, b) => costs[a] - costs[b]);

    const sortedCost = new Int32Array(n);
    const prefMax = new Int32Array(n);
    let ans = 0;

    for (let i = 0; i < n; i++) {
        const c = costs[idx[i]];
        const cap = capacity[idx[i]];
        sortedCost[i] = c;
        prefMax[i] = i === 0 ? cap : Math.max(prefMax[i - 1], cap);
        if (c < budget && cap > ans) ans = cap;
    }

    for (let i = 1; i < n; i++) {
        const c = sortedCost[i];
        if (c >= budget) break;
        const limit = budget - c - 1;
        let lo = 0;
        let hi = i - 1;
        let best = -1;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            if (sortedCost[mid] <= limit) {
                best = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        if (best !== -1) {
            const total = capacity[idx[i]] + prefMax[best];
            if (total > ans) ans = total;
        }
    }

    return ans;
};
