var findMinimumTime = function(tasks) {
    tasks.sort((a, b) => a[1] - b[1]);
    const used = new Uint8Array(2001);
    let ans = 0;
    for (const [s, e, d] of tasks) {
        let rem = d;
        for (let t = s; t <= e; t++) if (used[t]) rem--;
        for (let t = e; t >= s && rem > 0; t--) {
            if (!used[t]) {
                used[t] = 1;
                ans++;
                rem--;
            }
        }
    }
    return ans;
};
