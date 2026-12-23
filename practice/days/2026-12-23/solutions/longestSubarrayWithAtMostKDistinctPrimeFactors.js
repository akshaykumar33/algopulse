var longestSubarray = function(nums, k) {
    const n = nums.length;
    let maxVal = 0;
    for (let i = 0; i < n; i++) {
        if (nums[i] > maxVal) maxVal = nums[i];
    }
    const spf = new Int32Array(maxVal + 1);
    for (let i = 2; i <= maxVal; i++) {
        if (spf[i] === 0) {
            spf[i] = i;
            if (i * i <= maxVal) {
                for (let j = i * i; j <= maxVal; j += i) {
                    if (spf[j] === 0) spf[j] = i;
                }
            }
        }
    }
    const factors = new Array(n);
    for (let i = 0; i < n; i++) {
        let x = nums[i];
        const f = [];
        while (x > 1) {
            const p = spf[x];
            f.push(p);
            while (x % p === 0) x = (x / p) | 0;
        }
        factors[i] = f;
    }
    const freq = new Int32Array(maxVal + 1);
    let distinct = 0;
    let l = 0;
    let ans = 0;
    for (let r = 0; r < n; r++) {
        const fr = factors[r];
        for (let i = 0; i < fr.length; i++) {
            const p = fr[i];
            if (freq[p] === 0) distinct++;
            freq[p]++;
        }
        while (distinct > k) {
            const fl = factors[l];
            for (let i = 0; i < fl.length; i++) {
                const p = fl[i];
                freq[p]--;
                if (freq[p] === 0) distinct--;
            }
            l++;
        }
        const len = r - l + 1;
        if (len > ans) ans = len;
    }
    return ans;
};
