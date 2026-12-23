var rearrangeArray = function(nums, k) {
    const n = nums.length;
    const res = nums.slice();
    res.sort((a, b) => b - a);
    let pref = 0;
    for (let i = 0; i < n; i++) {
        if (pref + res[i] === k) {
            if (i === n - 1) return [];
            let j = i + 1;
            while (j < n && res[j] === res[i]) j++;
            if (j < n) {
                const tmp = res[i];
                res[i] = res[j];
                res[j] = tmp;
            } else {
                if (res[0] === res[i]) return [];
                const tmp = res[0];
                res[0] = res[i + 1];
                res[i + 1] = tmp;
            }
            return res;
        }
        pref += res[i];
        if (pref > k) return res;
    }
    return res;
};
