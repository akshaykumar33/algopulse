var validStrings = function(n) {
    const res = [];
    const cur = new Array(n);
    const dfs = (idx, prevZero) => {
        if (idx === n) {
            res.push(cur.join(''));
            return;
        }
        if (!prevZero) {
            cur[idx] = '0';
            dfs(idx + 1, true);
        }
        cur[idx] = '1';
        dfs(idx + 1, false);
    };
    dfs(0, false);
    return res;
};
