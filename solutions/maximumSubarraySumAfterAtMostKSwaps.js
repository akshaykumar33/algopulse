var maxSum = function(nums, k) {
    const n = nums.length;
    if (k === 0) {
        let cur = nums[0];
        let best = nums[0];
        for (let i = 1; i < n; i++) {
            cur = Math.max(nums[i], cur + nums[i]);
            if (cur > best) best = cur;
        }
        return best;
    }

    const makeHeap = (isMax) => {
        const h = [];
        let len = 0;
        const cmp = (a, b) => isMax ? nums[a] > nums[b] : nums[a] < nums[b];
        const push = (idx) => {
            let i = len++;
            h[i] = idx;
            while (i > 0) {
                const p = (i - 1) >> 1;
                if (cmp(h[i], h[p])) {
                    const t = h[i];
                    h[i] = h[p];
                    h[p] = t;
                    i = p;
                } else {
                    break;
                }
            }
        };
        const pop = () => {
            const top = h[0];
            len--;
            if (len > 0) {
                h[0] = h[len];
                let i = 0;
                while (true) {
                    const l = (i << 1) + 1;
                    const r = l + 1;
                    let best = i;
                    if (l < len && cmp(h[l], h[best])) best = l;
                    if (r < len && cmp(h[r], h[best])) best = r;
                    if (best !== i) {
                        const t = h[i];
                        h[i] = h[best];
                        h[best] = t;
                        i = best;
                    } else {
                        break;
                    }
                }
            }
            return top;
        };
        return {
            push,
            pop,
            peek: () => h[0],
            size: () => len,
            clear: () => { len = 0; }
        };
    };

    const keptOut = makeHeap(true);
    const borrowed = makeHeap(false);
    const keptIn = makeHeap(false);
    const evicted = makeHeap(true);
    const state = new Uint8Array(n);

    const clean = (heap, target) => {
        while (heap.size() > 0 && state[heap.peek()] !== target) heap.pop();
    };

    let ans = -Infinity;
    for (let l = 0; l < n; l++) {
        keptOut.clear();
        borrowed.clear();
        keptIn.clear();
        evicted.clear();
        for (let i = 0; i < n; i++) {
            state[i] = 0;
            keptOut.push(i);
        }
        let inSum = 0;
        let evictedSum = 0;
        let borrowedSum = 0;
        let evCnt = 0;
        let brCnt = 0;
        let koCnt = n;
        let kiCnt = 0;

        for (let r = l; r < n; r++) {
            const v = nums[r];
            if (state[r] === 2) {
                borrowedSum -= v;
                brCnt--;
            } else {
                koCnt--;
            }
            state[r] = 1;
            inSum += v;
            kiCnt++;
            keptIn.push(r);

            while (evCnt > brCnt) {
                clean(evicted, 3);
                const x = evicted.pop();
                state[x] = 1;
                evictedSum -= nums[x];
                evCnt--;
                kiCnt++;
                keptIn.push(x);
            }

            while (evCnt > 0 && kiCnt > 0) {
                clean(evicted, 3);
                clean(keptIn, 1);
                if (nums[evicted.peek()] > nums[keptIn.peek()]) {
                    const a = evicted.pop();
                    const b = keptIn.pop();
                    state[a] = 1;
                    state[b] = 3;
                    evictedSum += nums[b] - nums[a];
                    keptIn.push(a);
                    evicted.push(b);
                } else {
                    break;
                }
            }

            while (brCnt > 0 && koCnt > 0) {
                clean(borrowed, 2);
                clean(keptOut, 0);
                if (nums[borrowed.peek()] < nums[keptOut.peek()]) {
                    const a = borrowed.pop();
                    const b = keptOut.pop();
                    state[a] = 0;
                    state[b] = 2;
                    borrowedSum += nums[b] - nums[a];
                    keptOut.push(a);
                    borrowed.push(b);
                } else {
                    break;
                }
            }

            while (brCnt > 0) {
                clean(borrowed, 2);
                clean(evicted, 3);
                if (nums[borrowed.peek()] <= nums[evicted.peek()]) {
                    const a = borrowed.pop();
                    const b = evicted.pop();
                    state[a] = 0;
                    state[b] = 1;
                    borrowedSum -= nums[a];
                    evictedSum -= nums[b];
                    brCnt--;
                    evCnt--;
                    koCnt++;
                    kiCnt++;
                    keptOut.push(a);
                    keptIn.push(b);
                } else {
                    break;
                }
            }

            while (brCnt < k && koCnt > 0 && kiCnt > 0) {
                clean(keptOut, 0);
                clean(keptIn, 1);
                if (nums[keptOut.peek()] > nums[keptIn.peek()]) {
                    const a = keptOut.pop();
                    const b = keptIn.pop();
                    state[a] = 2;
                    state[b] = 3;
                    borrowedSum += nums[a];
                    evictedSum += nums[b];
                    brCnt++;
                    evCnt++;
                    koCnt--;
                    kiCnt--;
                    borrowed.push(a);
                    evicted.push(b);
                } else {
                    break;
                }
            }

            const cur = inSum - evictedSum + borrowedSum;
            if (cur > ans) ans = cur;
        }
    }
    return ans;
};
