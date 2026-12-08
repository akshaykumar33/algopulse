var maxSum = function(grid, limits, k) {
    const pool = [];
    for (let i = 0; i < grid.length; i++) {
        const row = grid[i].slice().sort((a, b) => b - a);
        const take = Math.min(limits[i], row.length);
        for (let j = 0; j < take; j++) pool.push(row[j]);
    }
    pool.sort((a, b) => b - a);
    let ans = 0;
    for (let i = 0; i < k; i++) ans += pool[i];
    return ans;
};
