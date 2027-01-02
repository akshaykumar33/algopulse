class MaxPQ {
    constructor() {
        this.a = [];
    }
    push(val) {
        const a = this.a;
        a.push(val);
        let i = a.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (a[p] >= a[i]) break;
            const t = a[p];
            a[p] = a[i];
            a[i] = t;
            i = p;
        }
    }
    pop() {
        const a = this.a;
        const top = a[0];
        const last = a.pop();
        if (a.length > 0) {
            a[0] = last;
            let i = 0;
            const n = a.length;
            while (true) {
                let best = i;
                const l = (i << 1) + 1;
                const r = l + 1;
                if (l < n && a[l] > a[best]) best = l;
                if (r < n && a[r] > a[best]) best = r;
                if (best === i) break;
                const t = a[i];
                a[i] = a[best];
                a[best] = t;
                i = best;
            }
        }
        return top;
    }
}

var minimumDeviation = function(nums) {
    const pq = new MaxPQ();
    let minVal = Infinity;
    for (let i = 0; i < nums.length; i++) {
        let v = nums[i];
        if ((v & 1) === 1) v *= 2;
        if (v < minVal) minVal = v;
        pq.push(v);
    }
    let ans = Infinity;
    while (true) {
        const maxVal = pq.pop();
        if (maxVal - minVal < ans) ans = maxVal - minVal;
        if ((maxVal & 1) === 1) break;
        const half = maxVal / 2;
        if (half < minVal) minVal = half;
        pq.push(half);
    }
    return ans;
};
