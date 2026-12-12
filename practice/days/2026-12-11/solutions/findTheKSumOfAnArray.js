var kSum = function(nums, k) {
    let maxSum = 0;
    const n = nums.length;
    const absNums = new Float64Array(n);
    for (let i = 0; i < n; i++) {
        const v = nums[i];
        if (v >= 0) {
            maxSum += v;
            absNums[i] = v;
        } else {
            absNums[i] = -v;
        }
    }
    if (k === 1) return maxSum;
    absNums.sort();
    const heapSum = [absNums[0]];
    const heapIdx = [0];
    const push = (s, idx) => {
        let i = heapSum.length;
        heapSum.push(s);
        heapIdx.push(idx);
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heapSum[p] <= heapSum[i]) break;
            const ts = heapSum[p];
            const ti = heapIdx[p];
            heapSum[p] = heapSum[i];
            heapIdx[p] = heapIdx[i];
            heapSum[i] = ts;
            heapIdx[i] = ti;
            i = p;
        }
    };
    const pop = () => {
        const s = heapSum[0];
        const idx = heapIdx[0];
        const ls = heapSum.pop();
        const li = heapIdx.pop();
        if (heapSum.length > 0) {
            heapSum[0] = ls;
            heapIdx[0] = li;
            let i = 0;
            const len = heapSum.length;
            while (true) {
                let best = i;
                const l = (i << 1) + 1;
                const r = l + 1;
                if (l < len && heapSum[l] < heapSum[best]) best = l;
                if (r < len && heapSum[r] < heapSum[best]) best = r;
                if (best === i) break;
                const ts = heapSum[best];
                const ti = heapIdx[best];
                heapSum[best] = heapSum[i];
                heapIdx[best] = heapIdx[i];
                heapSum[i] = ts;
                heapIdx[i] = ti;
                i = best;
            }
        }
        return [s, idx];
    };
    for (let step = 1; step < k; step++) {
        const [s, i] = pop();
        if (step === k - 1) return maxSum - s;
        if (i + 1 < n) {
            push(s + absNums[i + 1], i + 1);
            push(s - absNums[i] + absNums[i + 1], i + 1);
        }
    }
    return maxSum;
};
