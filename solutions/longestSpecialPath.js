var longestSpecialPath = function(edges, nums) {
    const n = nums.length;
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v, w] of edges) {
        adj[u].push([v, w]);
        adj[v].push([u, w]);
    }
    let maxLen = 0, minNodes = 1;
    const pref = [0];
    const lastIdx = new Map();
    function dfs(u, p, left) {
        const prev = lastIdx.has(nums[u]) ? lastIdx.get(nums[u]) : -1;
        if (prev >= left) left = prev + 1;
        const curIdx = pref.length - 1;
        const curLen = pref[curIdx] - pref[left];
        const curNodes = curIdx - left + 1;
        if (curLen > maxLen || (curLen === maxLen && curNodes < minNodes)) {
            maxLen = curLen;
            minNodes = curNodes;
        }
        lastIdx.set(nums[u], curIdx);
        for (const [v, w] of adj[u]) {
            if (v === p) continue;
            pref.push(pref[curIdx] + w);
            dfs(v, u, left);
            pref.pop();
        }
        if (prev === -1) lastIdx.delete(nums[u]);
        else lastIdx.set(nums[u], prev);
    }
    dfs(0, -1, 0);
    return [maxLen, minNodes];
};
