var rectangleArea = function(rectangles) {
    const MOD = 1000000007n;
    const xs = [];
    for (let i = 0; i < rectangles.length; i++) {
        xs.push(rectangles[i][0], rectangles[i][2]);
    }
    xs.sort((a, b) => a - b);
    const uniqX = [];
    for (let i = 0; i < xs.length; i++) {
        if (i === 0 || xs[i] !== xs[i - 1]) uniqX.push(xs[i]);
    }
    const sorted = rectangles.slice().sort((a, b) => a[1] - b[1]);
    let ans = 0n;
    for (let i = 0; i + 1 < uniqX.length; i++) {
        const x1 = uniqX[i];
        const x2 = uniqX[i + 1];
        const dx = BigInt(x2 - x1);
        let coveredY = 0;
        let curStart = -1;
        let curEnd = -1;
        for (let j = 0; j < sorted.length; j++) {
            const rect = sorted[j];
            if (rect[0] <= x1 && rect[2] >= x2) {
                const y1 = rect[1];
                const y2 = rect[3];
                if (y1 > curEnd) {
                    coveredY += curEnd - curStart;
                    curStart = y1;
                    curEnd = y2;
                } else if (y2 > curEnd) {
                    curEnd = y2;
                }
            }
        }
        coveredY += curEnd - curStart;
        if (coveredY > 0) {
            ans = (ans + dx * BigInt(coveredY)) % MOD;
        }
    }
    return Number(ans);
};
