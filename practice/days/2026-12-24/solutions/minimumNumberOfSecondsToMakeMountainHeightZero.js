var minNumberOfSeconds = function(mountainHeight, workerTimes) {
    let minW = workerTimes[0];
    for (let i = 1; i < workerTimes.length; i++) {
        if (workerTimes[i] < minW) minW = workerTimes[i];
    }
    const maxTri = (mountainHeight * (mountainHeight + 1)) / 2;
    let lo = 0;
    let hi = minW * maxTri;
    const n = workerTimes.length;
    while (lo < hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        let total = 0;
        for (let i = 0; i < n; i++) {
            const q = Math.floor(mid / workerTimes[i]);
            if (q >= maxTri) {
                total = mountainHeight;
                break;
            }
            let x = Math.floor((-1 + Math.sqrt(1 + 8 * q)) / 2);
            while (((x + 1) * (x + 2)) / 2 <= q) x++;
            while ((x * (x + 1)) / 2 > q) x--;
            total += x;
            if (total >= mountainHeight) break;
        }
        if (total >= mountainHeight) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo;
};
