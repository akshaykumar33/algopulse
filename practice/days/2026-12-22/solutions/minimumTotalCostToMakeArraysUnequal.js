var minimumTotalCost = function(nums1, nums2) {
    const n = nums1.length;
    const freq = new Int32Array(n + 1);
    let total = 0;
    let ans = 0;
    let maxVal = 0;
    let maxFreq = 0;

    for (let i = 0; i < n; i++) {
        if (nums1[i] === nums2[i]) {
            const v = nums1[i];
            total++;
            ans += i;
            freq[v]++;
            if (freq[v] > maxFreq) {
                maxFreq = freq[v];
                maxVal = v;
            }
        }
    }

    for (let i = 0; i < n && maxFreq * 2 > total; i++) {
        if (nums1[i] !== nums2[i] && nums1[i] !== maxVal && nums2[i] !== maxVal) {
            total++;
            ans += i;
        }
    }

    return maxFreq * 2 > total ? -1 : ans;
};
