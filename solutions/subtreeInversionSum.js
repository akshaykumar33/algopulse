var subtreeInversionSum = function(edges, nums, k) {
    const n = nums.length;
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }
    const parent = new Int32Array(n).fill(-1);
    const order = [0];
    let head = 0;
    while (head < order.length) {
        const u = order[head++];
        for (const v of adj[u]) {
            if (v !== parent[u]) {
                parent[v] = u;
                order.push(v);
            }
        }
    }
    const S = (k + 1) * 2;
    const dp = Array.from({ length: n }, () => new Float64Array(S));
    for (let i = n - 1; i >= 0; i--) {
        const u = order[i];
        const curArr = dp[u];
        for (let d = 0; d <= k; d++) {
            const nd = d + 1 <= k ? d + 1 : k;
            for (let p = 0; p < 2; p++) {
                const val = p === 0 ? nums[u] : -nums[u];
                let noFlip = val;
                for (const v of adj[u]) {
                    if (v === parent[u]) continue;
                    noFlip += dp[v][nd * 2 + p];
                }
                let best = noFlip;
                if (d === k) {
                    const np = p ^ 1;
                    let flip = -val;
                    for (const v of adj[u]) {
                        if (v === parent[u]) continue;
                        flip += dp[v][1 * 2 + np];
                    }
                    if (flip > best) best = flip;
                }
                curArr[d * 2 + p] = best;
            }
        }
    }
    return dp[0][k * 2];
};
