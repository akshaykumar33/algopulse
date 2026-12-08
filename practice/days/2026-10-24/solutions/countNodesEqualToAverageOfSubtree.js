var averageOfSubtree = function(root) {
  let ans = 0;
  const dfs = (node) => {
    if (!node) return [0, 0];
    const [ls, lc] = dfs(node.left);
    const [rs, rc] = dfs(node.right);
    const sum = ls + rs + node.val;
    const cnt = lc + rc + 1;
    if (Math.floor(sum / cnt) === node.val) ans++;
    return [sum, cnt];
  };
  dfs(root);
  return ans;
};
