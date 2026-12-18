var maximumStrongPairXor = function(nums) {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    const MAXB = 20;
    const ch0 = [0], ch1 = [0], cnt = [0];
    function add(x, d) {
        let u = 0;
        for (let b = MAXB - 1; b >= 0; b--) {
            const bit = (x >> b) & 1;
            const arr = bit === 0 ? ch0 : ch1;
            if (arr[u] === 0) {
                arr[u] = ch0.length;
                ch0.push(0); ch1.push(0); cnt.push(0);
            }
            u = arr[u];
            cnt[u] += d;
        }
    }
    function query(x) {
        let u = 0, res = 0;
        for (let b = MAXB - 1; b >= 0; b--) {
            const bit = (x >> b) & 1;
            const want = bit === 0 ? ch1[u] : ch0[u];
            if (want !== 0 && cnt[want] > 0) {
                res |= 1 << b;
                u = want;
            } else {
                u = bit === 0 ? ch0[u] : ch1[u];
                if (u === 0) break;
            }
        }
        return res;
    }
    let l = 0, ans = 0;
    for (let r = 0; r < n; r++) {
        add(nums[r], 1);
        while (nums[l] * 2 < nums[r]) add(nums[l++], -1);
        const cur = query(nums[r]);
        if (cur > ans) ans = cur;
    }
    return ans;
};
