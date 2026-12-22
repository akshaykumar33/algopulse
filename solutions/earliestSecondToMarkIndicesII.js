var earliestSecondToMarkIndices = function(nums, changeIndices) {
    const n = nums.length;
    const m = changeIndices.length;
    let totalNeed = n;
    for (let i = 0; i < n; i++) totalNeed += nums[i];

    const heap = new Int32Array(m + 5);

    function can(t) {
        const first = new Int32Array(n);
        first.fill(-1);
        for (let s = 0; s < t; s++) {
            const idx = changeIndices[s] - 1;
            if (nums[idx] > 1 && first[idx] === -1) {
                first[idx] = s;
            }
        }
        let hSize = 0;
        let saved = 0;
        let free = 0;
        for (let s = t - 1; s >= 0; s--) {
            const idx = changeIndices[s] - 1;
            if (first[idx] === s) {
                const v = nums[idx];
                heap[hSize] = v;
                let cur = hSize++;
                while (cur > 0) {
                    const p = (cur - 1) >> 1;
                    if (heap[p] <= heap[cur]) break;
                    const tmp = heap[p];
                    heap[p] = heap[cur];
                    heap[cur] = tmp;
                    cur = p;
                }
                saved += v + 1;
                free--;
                if (free < 0) {
                    const minVal = heap[0];
                    hSize--;
                    heap[0] = heap[hSize];
                    let p = 0;
                    while (true) {
                        const l = p * 2 + 1;
                        const r = l + 1;
                        let sm = p;
                        if (l < hSize && heap[l] < heap[sm]) sm = l;
                        if (r < hSize && heap[r] < heap[sm]) sm = r;
                        if (sm === p) break;
                        const tmp = heap[p];
                        heap[p] = heap[sm];
                        heap[sm] = tmp;
                        p = sm;
                    }
                    saved -= minVal + 1;
                    free += 2;
                }
            } else {
                free++;
            }
        }
        return free >= totalNeed - saved;
    }

    let lo = 1;
    let hi = m;
    let ans = -1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (can(mid)) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
};
