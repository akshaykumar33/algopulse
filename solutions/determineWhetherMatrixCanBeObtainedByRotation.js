var findRotation = function(mat, target) {
    const n = mat.length;
    let r0 = true;
    let r1 = true;
    let r2 = true;
    let r3 = true;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const v = mat[i][j];
            if (v !== target[i][j]) r0 = false;
            if (v !== target[j][n - 1 - i]) r1 = false;
            if (v !== target[n - 1 - i][n - 1 - j]) r2 = false;
            if (v !== target[n - 1 - j][i]) r3 = false;
        }
    }
    return r0 || r1 || r2 || r3;
};
