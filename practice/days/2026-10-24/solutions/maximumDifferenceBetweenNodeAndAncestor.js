var maxAncestorDiff = function(root) {
  let ans = 0;
  const dfs = (node, mn, mx) => {
    if (!node) return;
    const d1 = Math.abs(node.val - mn);
    const d2 = Math.abs(node.val - mx);
    if (d1 > ans) ans = d1;
    if (d2 > ans) ans = d2;
    const nmn = node.val < mn ? node.val : mn;
    const nmx = node.val > mx ? node.val : mx;
    dfs(node.left, nmn, nmx);
    dfs(node.right, nmn, nmx);
  };
  dfs(root, root.val, root.val);
  return ans;
};
