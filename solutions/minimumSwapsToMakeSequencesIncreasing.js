var minSwap = function(nums1, nums2) {
    let keep = 0, swap = 1;
    for (let i = 1; i < nums1.length; i++) {
        let nkeep = Infinity, nswap = Infinity;
        if (nums1[i] > nums1[i - 1] && nums2[i] > nums2[i - 1]) {
            nkeep = Math.min(nkeep, keep);
            nswap = Math.min(nswap, swap + 1);
        }
        if (nums1[i] > nums2[i - 1] && nums2[i] > nums1[i - 1]) {
            nkeep = Math.min(nkeep, swap);
            nswap = Math.min(nswap, keep + 1);
        }
        keep = nkeep;
        swap = nswap;
    }
    return Math.min(keep, swap);
};
