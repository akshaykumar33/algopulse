var getPermutation = function(n, k) {
    const fact = new Array(n + 1);
    fact[0] = 1;
    const nums = [];
    for (let i = 1; i <= n; i++) {
        fact[i] = fact[i - 1] * i;
        nums.push(i);
    }
    let rem = k - 1;
    let res = '';
    for (let i = n; i >= 1; i--) {
        const idx = Math.floor(rem / fact[i - 1]);
        rem %= fact[i - 1];
        res += nums[idx];
        nums.splice(idx, 1);
    }
    return res;
};
