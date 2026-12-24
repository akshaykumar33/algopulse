var gridGame = function(grid) {
    const n = grid[0].length;
    let topSum = 0;
    for (let i = 0; i < n; i++) {
        topSum += grid[0][i];
    }
    let botSum = 0;
    let ans = Infinity;
    for (let i = 0; i < n; i++) {
        topSum -= grid[0][i];
        const cur = topSum > botSum ? topSum : botSum;
        if (cur < ans) ans = cur;
        botSum += grid[1][i];
    }
    return ans;
};
