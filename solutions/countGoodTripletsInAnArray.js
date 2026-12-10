var goodTriplets = function(nums1, nums2) {
    const n = nums1.length;
    const pos2 = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        pos2[nums2[i]] = i;
    }
    const bit = new Int32Array(n + 1);
    const add = (idx) => {
        for (let i = idx + 1; i <= n; i += i & -i) {
            bit[i]++;
        }
    };
    const query = (idx) => {
        let s = 0;
        for (let i = idx; i > 0; i -= i & -i) {
            s += bit[i];
        }
        return s;
    };
    let ans = 0;
    for (let j = 0; j < n; j++) {
        const p = pos2[nums1[j]];
        const leftSmaller = query(p);
        const rightLarger = (n - 1 - p) - (j - leftSmaller);
        ans += leftSmaller * rightLarger;
        add(p);
    }
    return ans;
};
