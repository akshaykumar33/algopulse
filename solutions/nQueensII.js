var totalNQueens = function(n) {
    const full = (1 << n) - 1;
    let ans = 0;
    function dfs(cols, diag1, diag2) {
        if (cols === full) {
            ans++;
            return;
        }
        let avail = full & ~(cols | diag1 | diag2);
        while (avail !== 0) {
            const bit = avail & -avail;
            avail ^= bit;
            dfs(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1);
        }
    }
    dfs(0, 0, 0);
    return ans;
};
