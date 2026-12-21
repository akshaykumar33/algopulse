var getSum = function(nums) {
    const n = nums.length;
    const pref = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + nums[i];

    const d1 = new Int32Array(n);
    let l = 0;
    let r = -1;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
        while (i - k >= 0 && i + k < n && nums[i - k] === nums[i + k]) k++;
        d1[i] = k;
        if (i + k - 1 > r) {
            l = i - k + 1;
            r = i + k - 1;
        }
        const s = pref[i + k] - pref[i - k + 1];
        if (s > ans) ans = s;
    }

    const d2 = new Int32Array(n);
    l = 0;
    r = -1;
    for (let i = 0; i < n; i++) {
        let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
        while (i - k - 1 >= 0 && i + k < n && nums[i - k - 1] === nums[i + k]) k++;
        d2[i] = k;
        if (i + k - 1 > r) {
            l = i - k;
            r = i + k - 1;
        }
        if (k > 0) {
            const s = pref[i + k] - pref[i - k];
            if (s > ans) ans = s;
        }
    }

    return ans;
};
