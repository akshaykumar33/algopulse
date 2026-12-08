var loudAndRich = function(richer, quiet) {
    const n = quiet.length;
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < richer.length; i++) {
        adj[richer[i][1]].push(richer[i][0]);
    }
    const ans = new Array(n).fill(-1);
    function dfs(u) {
        if (ans[u] !== -1) return ans[u];
        let best = u;
        const list = adj[u];
        for (let i = 0; i < list.length; i++) {
            const c = dfs(list[i]);
            if (quiet[c] < quiet[best]) best = c;
        }
        ans[u] = best;
        return best;
    }
    for (let i = 0; i < n; i++) dfs(i);
    return ans;
};
