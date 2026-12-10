var longestObstacleCourseAtEachPosition = function(obstacles) {
    const n = obstacles.length;
    const ans = new Array(n);
    const tails = [];
    for (let i = 0; i < n; i++) {
        const x = obstacles[i];
        let lo = 0;
        let hi = tails.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (tails[mid] <= x) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        tails[lo] = x;
        ans[i] = lo + 1;
    }
    return ans;
};
