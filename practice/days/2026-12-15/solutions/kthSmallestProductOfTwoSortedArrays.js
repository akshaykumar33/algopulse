var kthSmallestProduct = function(nums1, nums2, k) {
    const neg1Abs = [];
    const pos1 = [];
    let z1 = 0;
    for (let i = nums1.length - 1; i >= 0; i--) {
        if (nums1[i] < 0) neg1Abs.push(-nums1[i]);
    }
    for (let i = 0; i < nums1.length; i++) {
        if (nums1[i] === 0) z1++;
        else if (nums1[i] > 0) pos1.push(nums1[i]);
    }
    const neg2Abs = [];
    const pos2 = [];
    let z2 = 0;
    for (let i = nums2.length - 1; i >= 0; i--) {
        if (nums2[i] < 0) neg2Abs.push(-nums2[i]);
    }
    for (let i = 0; i < nums2.length; i++) {
        if (nums2[i] === 0) z2++;
        else if (nums2[i] > 0) pos2.push(nums2[i]);
    }
    const countPosLE = (a, b, target) => {
        let res = 0;
        let j = b.length - 1;
        for (let i = 0; i < a.length; i++) {
            const ai = a[i];
            while (j >= 0 && ai * b[j] > target) j--;
            res += j + 1;
        }
        return res;
    };
    const countPosGE = (a, b, target) => {
        let res = 0;
        let j = b.length;
        for (let i = 0; i < a.length; i++) {
            const ai = a[i];
            while (j > 0 && ai * b[j - 1] >= target) j--;
            res += b.length - j;
        }
        return res;
    };
    const totalZeros = z1 * nums2.length + (nums1.length - z1) * z2;
    const totalNegs = neg1Abs.length * pos2.length + pos1.length * neg2Abs.length;
    const countLE = (mid) => {
        if (mid >= 0) {
            return totalZeros + totalNegs + countPosLE(pos1, pos2, mid) + countPosLE(neg1Abs, neg2Abs, mid);
        }
        const target = -mid;
        return countPosGE(neg1Abs, pos2, target) + countPosGE(pos1, neg2Abs, target);
    };
    let lo = -10000000000;
    let hi = 10000000000;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (countLE(mid) >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
};
