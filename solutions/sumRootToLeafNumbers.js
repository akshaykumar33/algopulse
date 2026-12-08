var sumNumbers = function(root) {
  const dfs = (node, cur) => {
    if (!node) return 0;
    const nxt = cur * 10 + node.val;
    if (!node.left && !node.right) return nxt;
    return dfs(node.left, nxt) + dfs(node.right, nxt);
  };
  return dfs(root, 0);
};
