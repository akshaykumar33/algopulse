var numberOfPairs = function(nums1, nums2, diff) {
    const n = nums1.length;
    const OFF = 30001;
    const MAX = 60005;
    const bit = new Int32Array(MAX);
    const add = (idx) => {
        for (; idx < MAX; idx += idx & -idx) bit[idx]++;
    };
    const query = (idx) => {
        let s = 0;
        for (; idx > 0; idx -= idx & -idx) s += bit[idx];
        return s;
    };
    let ans = 0;
    for (let j = 0; j < n; j++) {
        const val = nums1[j] - nums2[j];
        ans += query(val + diff + OFF);
        add(val + OFF);
    }
    return ans;
};
