var checkEqualPartitions = function(nums, target) {
    const n = nums.length;
    const t = BigInt(target);
    const b = new Array(n);
    let total = 1n;
    for (let i = 0; i < n; i++) {
        b[i] = BigInt(nums[i]);
        total *= b[i];
    }
    if (total !== t * t) return false;
    if (t % b[0] !== 0n) return false;
    function dfs(idx, rem) {
        if (rem === 1n) return true;
        if (idx === n) return false;
        if (rem % b[idx] === 0n && dfs(idx + 1, rem / b[idx])) return true;
        return dfs(idx + 1, rem);
    }
    return dfs(1, t / b[0]);
};
