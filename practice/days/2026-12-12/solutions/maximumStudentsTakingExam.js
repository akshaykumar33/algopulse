var maxStudents = function(seats) {
    const m = seats.length;
    const n = seats[0].length;
    const totalMasks = 1 << n;

    const validMasks = [];
    const popcnt = new Int32Array(totalMasks);
    for (let mask = 0; mask < totalMasks; mask++) {
        popcnt[mask] = popcnt[mask >> 1] + (mask & 1);
        if ((mask & (mask >> 1)) === 0) {
            validMasks.push(mask);
        }
    }

    const rowAvail = new Int32Array(m);
    for (let r = 0; r < m; r++) {
        let avail = 0;
        for (let c = 0; c < n; c++) {
            if (seats[r][c] === '.') avail |= 1 << c;
        }
        rowAvail[r] = avail;
    }

    let dp = new Int32Array(totalMasks).fill(-1);
    dp[0] = 0;

    for (let r = 0; r < m; r++) {
        const ndp = new Int32Array(totalMasks).fill(-1);
        const avail = rowAvail[r];
        for (let i = 0; i < validMasks.length; i++) {
            const cur = validMasks[i];
            if ((cur & avail) !== cur) continue;
            let best = -1;
            for (let j = 0; j < validMasks.length; j++) {
                const prev = validMasks[j];
                if (dp[prev] === -1) continue;
                if ((cur & (prev >> 1)) === 0 && (cur & (prev << 1)) === 0) {
                    if (dp[prev] > best) best = dp[prev];
                }
            }
            if (best !== -1) {
                ndp[cur] = best + popcnt[cur];
            }
        }
        dp = ndp;
    }

    let ans = 0;
    for (let i = 0; i < totalMasks; i++) {
        if (dp[i] > ans) ans = dp[i];
    }
    return ans;
};
