var findMaxValueOfEquation = function(points, k) {
    const dq = [];
    let head = 0, ans = -Infinity;
    for (const [x, y] of points) {
        while (head < dq.length && x - dq[head][1] > k) head++;
        if (head < dq.length) {
            const cand = dq[head][0] + x + y;
            if (cand > ans) ans = cand;
        }
        const val = y - x;
        while (dq.length > head && dq[dq.length - 1][0] <= val) dq.pop();
        dq.push([val, x]);
    }
    return ans;
};
