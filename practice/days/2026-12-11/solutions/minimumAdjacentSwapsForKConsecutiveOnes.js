var minMoves = function(nums, k) {
    if (k === 1) return 0;
    const q = [];
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === 1) q.push(i - q.length);
    }
    const m = q.length;
    const pref = new Float64Array(m + 1);
    for (let i = 0; i < m; i++) pref[i + 1] = pref[i] + q[i];
    let ans = Infinity;
    const half = k >> 1;
    const rightCnt = k - 1 - half;
    for (let l = 0; l + k <= m; l++) {
        const r = l + k - 1;
        const mid = l + half;
        const leftSum = pref[mid] - pref[l];
        const rightSum = pref[r + 1] - pref[mid + 1];
        const cost = half * q[mid] - leftSum + rightSum - rightCnt * q[mid];
        if (cost < ans) ans = cost;
    }
    return ans;
};
