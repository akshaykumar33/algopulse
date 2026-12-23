var gcdSum = function(nums) {
    const gcd = (a, b) => {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };
    const n = nums.length;
    const pref = new Int32Array(n);
    let mx = 0;
    for (let i = 0; i < n; i++) {
        if (nums[i] > mx) mx = nums[i];
        pref[i] = gcd(nums[i], mx);
    }
    pref.sort();
    let ans = 0;
    for (let l = 0, r = n - 1; l < r; l++, r--) {
        ans += gcd(pref[l], pref[r]);
    }
    return ans;
};
