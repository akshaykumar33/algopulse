var pathExistenceQueries = function(n, nums, maxDiff, queries) {
    const comp = new Int32Array(n);
    for (let i = 1; i < n; i++) {
        comp[i] = comp[i - 1] + (nums[i] - nums[i - 1] <= maxDiff ? 0 : 1);
    }
    const ans = new Array(queries.length);
    for (let i = 0; i < queries.length; i++) {
        ans[i] = comp[queries[i][0]] === comp[queries[i][1]];
    }
    return ans;
};
