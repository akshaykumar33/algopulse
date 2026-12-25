var binaryTreePaths = function(root) {
  const ans = [];
  if (!root) return ans;
  const dfs = (node, path) => {
    const cur = path.length === 0 ? '' + node.val : path + '->' + node.val;
    if (!node.left && !node.right) {
      ans.push(cur);
      return;
    }
    if (node.left) dfs(node.left, cur);
    if (node.right) dfs(node.right, cur);
  };
  dfs(root, '');
  return ans;
};

module.exports = binaryTreePaths;
