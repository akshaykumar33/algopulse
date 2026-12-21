var earliestFullBloom = function(plantTime, growTime) {
    const n = plantTime.length;
    const idx = new Int32Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    idx.sort((a, b) => growTime[b] - growTime[a]);
    let cur = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        const id = idx[i];
        cur += plantTime[id];
        const bloom = cur + growTime[id];
        if (bloom > ans) ans = bloom;
    }
    return ans;
};
