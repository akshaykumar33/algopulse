var maxValidSplits = function(nums) {
    const n = nums.length;
    const suf = new Int32Array(n);

    function gcd(a, b) {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    function evalWithout(skip) {
        const m = skip === -1 ? n : n - 1;
        if (m < 2) return 0;

        let g = 0;
        let idx = m - 1;
        for (let i = n - 1; i >= 0; i--) {
            if (i === skip) continue;
            const v = nums[i];
            if (g === 0) g = v;
            else if (v % g !== 0) g = gcd(g, v);
            suf[idx--] = g;
        }

        let pref = 0;
        let cnt = 0;
        idx = 0;
        for (let i = 0; i < n; i++) {
            if (i === skip) continue;
            const v = nums[i];
            if (pref === 0) pref = v;
            else if (v % pref !== 0) pref = gcd(pref, v);
            if (idx < m - 1 && pref === suf[idx + 1]) {
                cnt++;
            }
            idx++;
        }
        return cnt;
    }

    let ans = evalWithout(-1);
    for (let i = 0; i < n; i++) {
        const cur = evalWithout(i);
        if (cur > ans) ans = cur;
    }
    return ans;
};
