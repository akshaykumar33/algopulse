var maximumValueSum = function(board) {
    const m = board.length;
    const n = board[0].length;
    const NEG = -1e15;
    const topRow = (row) => {
        let v1 = NEG, c1 = -1;
        let v2 = NEG, c2 = -1;
        let v3 = NEG, c3 = -1;
        for (let j = 0; j < n; j++) {
            const v = row[j];
            if (v > v1) {
                v3 = v2; c3 = c2;
                v2 = v1; c2 = c1;
                v1 = v; c1 = j;
            } else if (v > v2) {
                v3 = v2; c3 = c2;
                v2 = v; c2 = j;
            } else if (v > v3) {
                v3 = v; c3 = j;
            }
        }
        return [v1, c1, v2, c2, v3, c3];
    };
    const rowTop = new Array(m);
    for (let i = 0; i < m; i++) rowTop[i] = topRow(board[i]);
    const pref = new Array(m);
    const colMax = new Float64Array(n).fill(NEG);
    for (let i = 0; i < m; i++) {
        const row = board[i];
        for (let j = 0; j < n; j++) {
            if (row[j] > colMax[j]) colMax[j] = row[j];
        }
        pref[i] = topRow(colMax);
    }
    const suff = new Array(m);
    colMax.fill(NEG);
    for (let i = m - 1; i >= 0; i--) {
        const row = board[i];
        for (let j = 0; j < n; j++) {
            if (row[j] > colMax[j]) colMax[j] = row[j];
        }
        suff[i] = topRow(colMax);
    }
    let ans = NEG;
    for (let r = 1; r < m - 1; r++) {
        const p = pref[r - 1];
        const q = rowTop[r];
        const s = suff[r + 1];
        for (let i = 0; i < 6; i += 2) {
            const v1 = p[i], c1 = p[i + 1];
            for (let j = 0; j < 6; j += 2) {
                const c2 = q[j + 1];
                if (c2 === c1) continue;
                const v2 = q[j];
                for (let k = 0; k < 6; k += 2) {
                    const c3 = s[k + 1];
                    if (c3 === c1 || c3 === c2) continue;
                    const tot = v1 + v2 + s[k];
                    if (tot > ans) ans = tot;
                }
            }
        }
    }
    return ans;
};
