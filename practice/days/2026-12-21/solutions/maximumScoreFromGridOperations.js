var maximumScore = function(grid) {
    const n = grid.length;
    if (n === 1) return 0;

    const pref = new Array(n);
    for (let j = 0; j < n; j++) {
        const col = new Float64Array(n + 1);
        for (let i = 0; i < n; i++) col[i + 1] = col[i] + grid[i][j];
        pref[j] = col;
    }

    let left = new Float64Array(n + 1);
    let right = new Float64Array(n + 1);
    let nLeft = new Float64Array(n + 1);
    let nRight = new Float64Array(n + 1);

    for (let j = 1; j < n; j++) {
        const prevCol = pref[j - 1];
        const curCol = pref[j];
        nLeft.fill(0);
        nRight.fill(0);
        for (let c = 0; c <= n; c++) {
            let bestL = 0;
            let bestR = 0;
            for (let p = 0; p <= n; p++) {
                const addPrev = c > p ? prevCol[c] - prevCol[p] : 0;
                const addCur = p > c ? curCol[p] - curCol[c] : 0;
                const vL1 = left[p] + addCur;
                const vL2 = right[p] + addPrev + addCur;
                if (vL1 > bestL) bestL = vL1;
                if (vL2 > bestL) bestL = vL2;
                const vR1 = left[p];
                const vR2 = right[p] + addPrev;
                if (vR1 > bestR) bestR = vR1;
                if (vR2 > bestR) bestR = vR2;
            }
            nLeft[c] = bestL;
            nRight[c] = bestR;
        }
        let tmp = left; left = nLeft; nLeft = tmp;
        tmp = right; right = nRight; nRight = tmp;
    }

    let ans = 0;
    for (let c = 0; c <= n; c++) {
        if (left[c] > ans) ans = left[c];
        if (right[c] > ans) ans = right[c];
    }
    return ans;
};
