var maxSum = function(nums1, nums2) {
    const MOD = 1000000007;
    const n1 = nums1.length;
    const n2 = nums2.length;
    let i = 0;
    let j = 0;
    let s1 = 0;
    let s2 = 0;
    while (i < n1 && j < n2) {
        if (nums1[i] < nums2[j]) {
            s1 += nums1[i++];
        } else if (nums2[j] < nums1[i]) {
            s2 += nums2[j++];
        } else {
            const best = (s1 > s2 ? s1 : s2) + nums1[i];
            s1 = best;
            s2 = best;
            i++;
            j++;
        }
    }
    while (i < n1) s1 += nums1[i++];
    while (j < n2) s2 += nums2[j++];
    return (s1 > s2 ? s1 : s2) % MOD;
};
