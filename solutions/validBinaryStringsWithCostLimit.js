var generateValidStrings = function(n, k) {
    const res = [];
    const cur = new Array(n);
    const dfs = (idx, prevOne, cost) => {
        if (idx === n) {
            res.push(cur.join(''));
            return;
        }
        cur[idx] = '0';
        dfs(idx + 1, false, cost);
        if (!prevOne && cost + idx <= k) {
            cur[idx] = '1';
            dfs(idx + 1, true, cost + idx);
        }
    };
    dfs(0, false, 0);
    return res;
};
