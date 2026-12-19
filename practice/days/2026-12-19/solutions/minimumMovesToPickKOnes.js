var minimumMoves = function(nums, k, maxChanges) {
    const n = nums.length;
    const pos = [];
    for (let i = 0; i < n; i++) if (nums[i] === 1) pos.push(i);
    let maxAdj = 0;
    for (let i = 0; i < pos.length; i++) {
        let c = 1;
        if (i > 0 && pos[i] - pos[i - 1] === 1) c++;
        if (i + 1 < pos.length && pos[i + 1] - pos[i] === 1) c++;
        if (c > maxAdj) maxAdj = c;
    }
    maxAdj = Math.min(maxAdj, k);
    if (maxAdj + maxChanges >= k) {
        if (k <= maxAdj) return Math.max(0, k - 1);
        const rem = k - maxAdj;
        return (maxAdj > 0 ? maxAdj - 1 : 0) + 2 * rem;
    }
    const need = k - maxChanges;
    const m = pos.length;
    const pref = new Float64Array(m + 1);
    for (let i = 0; i < m; i++) pref[i + 1] = pref[i] + pos[i];
    let ans = Infinity;
    for (let l = 0; l + need <= m; l++) {
        const r = l + need - 1;
        const mid = (l + r) >> 1;
        const left = pos[mid] * (mid - l) - (pref[mid] - pref[l]);
        const right = (pref[r + 1] - pref[mid + 1]) - pos[mid] * (r - mid);
        const cand = left + right + 2 * maxChanges;
        if (cand < ans) ans = cand;
    }
    return ans;
};
