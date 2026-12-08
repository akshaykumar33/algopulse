var numberOfSubmatrices = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const colX = new Int32Array(n);
    const colY = new Int32Array(n);
    let ans = 0;
    for (let r = 0; r < m; r++) {
        let rx = 0, ry = 0;
        const row = grid[r];
        for (let c = 0; c < n; c++) {
            if (row[c] === 'X') colX[c]++;
            else if (row[c] === 'Y') colY[c]++;
            rx += colX[c];
            ry += colY[c];
            if (rx > 0 && rx === ry) ans++;
        }
    }
    return ans;
};
