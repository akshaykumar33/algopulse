var minDifference = function(nums) {
    const n = nums.length;
    let maxFixed = 0;
    let mn = Infinity;
    let mx = -Infinity;
    for (let i = 0; i < n; i++) {
        if (nums[i] !== -1) {
            if (i + 1 < n && nums[i + 1] !== -1) {
                const diff = Math.abs(nums[i] - nums[i + 1]);
                if (diff > maxFixed) maxFixed = diff;
            }
            if ((i > 0 && nums[i - 1] === -1) || (i + 1 < n && nums[i + 1] === -1)) {
                if (nums[i] < mn) mn = nums[i];
                if (nums[i] > mx) mx = nums[i];
            }
        }
    }
    if (mn === Infinity) return maxFixed;

    const can = (d) => {
        const x = mn + d;
        const y = Math.max(x, mx - d);
        let i = 0;
        while (i < n) {
            if (nums[i] !== -1) {
                i++;
                continue;
            }
            let j = i;
            while (j < n && nums[j] === -1) j++;
            const len = j - i;
            const hasL = i > 0;
            const hasR = j < n;
            const l = hasL ? nums[i - 1] : 0;
            const r = hasR ? nums[j] : 0;
            if (hasL && hasR) {
                const bothX = Math.abs(l - x) <= d && Math.abs(r - x) <= d;
                const bothY = Math.abs(l - y) <= d && Math.abs(r - y) <= d;
                let ok = bothX || bothY;
                if (!ok && len >= 2 && y - x <= d) {
                    const a = l < r ? l : r;
                    const b = l < r ? r : l;
                    ok = Math.abs(a - x) <= d && Math.abs(b - y) <= d;
                }
                if (!ok) return false;
            } else if (hasL) {
                if (Math.abs(l - x) > d && Math.abs(l - y) > d) return false;
            } else if (hasR) {
                if (Math.abs(r - x) > d && Math.abs(r - y) > d) return false;
            }
            i = j;
        }
        return true;
    };

    let lo = maxFixed;
    let hi = Math.max(maxFixed, mx - mn);
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (can(mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
};
