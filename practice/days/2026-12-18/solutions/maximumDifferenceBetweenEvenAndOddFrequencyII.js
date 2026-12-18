var maxDifference = function(s, k) {
    const n = s.length;
    let ans = -Infinity;
    for (let a = 0; a < 5; a++) {
        for (let b = 0; b < 5; b++) {
            if (a === b) continue;
            const best = [Infinity, Infinity, Infinity, Infinity];
            let cntA = 0, cntB = 0;
            let prevA = 0, prevB = 0;
            let l = 0;
            for (let r = 0; r < n; r++) {
                const c = s.charCodeAt(r) - 48;
                if (c === a) cntA++;
                else if (c === b) cntB++;
                while (r - l + 1 >= k && cntB - prevB >= 2) {
                    const st = ((prevA & 1) << 1) | (prevB & 1);
                    if (prevA - prevB < best[st]) best[st] = prevA - prevB;
                    const lc = s.charCodeAt(l++) - 48;
                    if (lc === a) prevA++;
                    else if (lc === b) prevB++;
                }
                const targetSt = (((cntA & 1) ^ 1) << 1) | (cntB & 1);
                if (best[targetSt] !== Infinity) {
                    const cand = (cntA - cntB) - best[targetSt];
                    if (cand > ans) ans = cand;
                }
            }
        }
    }
    return ans;
};
