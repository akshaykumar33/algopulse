var maxOperations = function(nums) {
    const n = nums.length;
    const memo = new Int16Array(n * n);
    const vis = new Uint8Array(n * n);
    let tag = 0;
    function solveTarget(target) {
        tag++;
        function dfs(l, r) {
            if (r - l < 1) return 0;
            const id = l * n + r;
            if (vis[id] === tag) return memo[id];
            vis[id] = tag;
            let best = 0;
            if (nums[l] + nums[l + 1] === target) {
                const c = 1 + dfs(l + 2, r);
                if (c > best) best = c;
            }
            if (nums[r - 1] + nums[r] === target) {
                const c = 1 + dfs(l, r - 2);
                if (c > best) best = c;
            }
            if (nums[l] + nums[r] === target) {
                const c = 1 + dfs(l + 1, r - 1);
                if (c > best) best = c;
            }
            memo[id] = best;
            return best;
        }
        return dfs(0, n - 1);
    }
    const s1 = nums[0] + nums[1];
    const s2 = nums[n - 2] + nums[n - 1];
    const s3 = nums[0] + nums[n - 1];
    let ans = solveTarget(s1);
    if (s2 !== s1) ans = Math.max(ans, solveTarget(s2));
    if (s3 !== s1 && s3 !== s2) ans = Math.max(ans, solveTarget(s3));
    return ans;
};
