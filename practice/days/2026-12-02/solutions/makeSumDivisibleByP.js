var minSubarray = function(nums, p) {
    const n = nums.length;
    let total = 0;
    for (let i = 0; i < n; i++) {
        total = (total + nums[i]) % p;
    }
    if (total === 0) return 0;

    const last = new Map();
    last.set(0, -1);
    let cur = 0;
    let ans = n;
    for (let i = 0; i < n; i++) {
        cur = (cur + nums[i]) % p;
        const need = (cur - total + p) % p;
        if (last.has(need)) {
            const len = i - last.get(need);
            if (len < ans) ans = len;
        }
        last.set(cur, i);
    }
    return ans === n ? -1 : ans;
};
