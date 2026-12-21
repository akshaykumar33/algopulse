var uniquePathsIII = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    let sr = 0;
    let sc = 0;
    let target = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] !== -1) target++;
            if (grid[i][j] === 1) {
                sr = i;
                sc = j;
            }
        }
    }
    let ans = 0;
    const dfs = (r, c, vis) => {
        if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] === -1) return;
        if (grid[r][c] === 2) {
            if (vis === target) ans++;
            return;
        }
        const saved = grid[r][c];
        grid[r][c] = -1;
        dfs(r + 1, c, vis + 1);
        dfs(r - 1, c, vis + 1);
        dfs(r, c + 1, vis + 1);
        dfs(r, c - 1, vis + 1);
        grid[r][c] = saved;
    };
    dfs(sr, sc, 1);
    return ans;
};
