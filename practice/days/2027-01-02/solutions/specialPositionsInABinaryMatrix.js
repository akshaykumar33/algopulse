var numSpecial = function(mat) {
    const m = mat.length;
    const n = mat[0].length;
    const row = new Int32Array(m);
    const col = new Int32Array(n);
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (mat[i][j] === 1) {
                row[i]++;
                col[j]++;
            }
        }
    }
    let ans = 0;
    for (let i = 0; i < m; i++) {
        if (row[i] !== 1) continue;
        for (let j = 0; j < n; j++) {
            if (mat[i][j] === 1 && col[j] === 1) {
                ans++;
            }
        }
    }
    return ans;
};
