var countDominantNodes = function(root) {
    let ans = 0;
    function dfs(node) {
        if (node === null) return 0;
        let mx = node.val;
        if (node.left !== null) {
            const lm = dfs(node.left);
            if (lm > mx) mx = lm;
        }
        if (node.right !== null) {
            const rm = dfs(node.right);
            if (rm > mx) mx = rm;
        }
        if (node.val === mx) ans++;
        return mx;
    }
    dfs(root);
    return ans;
};
