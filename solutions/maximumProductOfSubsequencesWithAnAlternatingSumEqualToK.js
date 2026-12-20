var maxProduct = function(nums, k, limit) {
    let total = 0;
    for (let i = 0; i < nums.length; i++) total += nums[i];
    if (k > total || k < -total) return -1;

    const OFFSET = total;
    const BASE = 2 * total + 1;
    const OVER = limit + 1;
    let dp = new Map();

    for (let idx = 0; idx < nums.length; idx++) {
        const v = nums[idx];
        const next = new Map();

        function merge(key, prod) {
            let s = next.get(key);
            if (s === undefined) {
                s = new Set();
                next.set(key, s);
            }
            s.add(prod);
        }

        function mergeSet(key, src) {
            let s = next.get(key);
            if (s === undefined) {
                s = new Set();
                next.set(key, s);
            }
            for (const p of src) s.add(p);
        }

        for (const [key, set] of dp) {
            mergeSet(key, set);
            const parity = key >= BASE ? 1 : 0;
            const sum = (parity ? key - BASE : key) - OFFSET;
            const newSum = parity === 0 ? sum + v : sum - v;
            const newParity = parity ^ 1;
            const newKey = (newSum + OFFSET) + (newParity ? BASE : 0);
            if (v === 0) {
                merge(newKey, 0);
            } else if (v === 1) {
                mergeSet(newKey, set);
            } else {
                let s = next.get(newKey);
                if (s === undefined) {
                    s = new Set();
                    next.set(newKey, s);
                }
                for (const p of set) {
                    const np = p * v;
                    s.add(np > limit ? OVER : np);
                }
            }
        }

        const startKey = (v + OFFSET) + BASE;
        merge(startKey, v > limit ? OVER : v);
        dp = next;
    }

    let ans = -1;
    for (let parity = 0; parity < 2; parity++) {
        const key = (k + OFFSET) + (parity ? BASE : 0);
        const set = dp.get(key);
        if (set !== undefined) {
            for (const p of set) {
                if (p <= limit && p > ans) ans = p;
            }
        }
    }
    return ans;
};
