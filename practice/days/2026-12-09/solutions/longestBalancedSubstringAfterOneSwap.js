var longestBalanced = function(s) {
    const n = s.length;
    let tot0 = 0;
    let tot1 = 0;
    for (let i = 0; i < n; i++) {
        if (s[i] === '0') tot0++;
        else tot1++;
    }
    const lowerBound = (arr, target) => {
        let lo = 0;
        let hi = arr.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (arr[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo < arr.length ? arr[lo] : -1;
    };
    const buckets = new Array(2 * n + 1);
    buckets[n] = [0];
    let pref = 0;
    let ans = 0;
    for (let i = 1; i <= n; i++) {
        pref += s[i - 1] === '1' ? 1 : -1;
        const idx0 = pref + n;
        const b0 = buckets[idx0];
        if (b0 !== undefined) {
            const len = i - b0[0];
            if (len > ans) ans = len;
        }
        if (pref + 2 <= n) {
            const b1 = buckets[pref + 2 + n];
            if (b1 !== undefined) {
                const l = lowerBound(b1, i - 2 * tot1);
                if (l !== -1 && i - l > ans) ans = i - l;
            }
        }
        if (pref - 2 >= -n) {
            const b2 = buckets[pref - 2 + n];
            if (b2 !== undefined) {
                const l = lowerBound(b2, i - 2 * tot0);
                if (l !== -1 && i - l > ans) ans = i - l;
            }
        }
        if (buckets[idx0] === undefined) buckets[idx0] = [i];
        else buckets[idx0].push(i);
    }
    return ans;
};
