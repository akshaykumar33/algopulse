var maximumScore = function(nums, s) {
    const n = nums.length;
    const heap = new Int32Array(n);
    let sz = 0;
    const push = (val) => {
        let i = sz++;
        heap[i] = val;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p] >= heap[i]) break;
            const t = heap[p];
            heap[p] = heap[i];
            heap[i] = t;
            i = p;
        }
    };
    const pop = () => {
        const top = heap[0];
        const last = heap[--sz];
        if (sz > 0) {
            let i = 0;
            heap[0] = last;
            while (true) {
                let best = i;
                const l = (i << 1) + 1;
                const r = l + 1;
                if (l < sz && heap[l] > heap[best]) best = l;
                if (r < sz && heap[r] > heap[best]) best = r;
                if (best === i) break;
                const t = heap[i];
                heap[i] = heap[best];
                heap[best] = t;
                i = best;
            }
        }
        return top;
    };
    let ans = 0;
    for (let i = 0; i < n; i++) {
        push(nums[i]);
        if (s.charCodeAt(i) === 49) {
            ans += pop();
        }
    }
    return ans;
};
