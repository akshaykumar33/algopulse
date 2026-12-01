var verticalTraversal = function(root) {
  const nodes = [];
  const dfs = (node, row, col) => {
    if (!node) return;
    nodes.push([col, row, node.val]);
    dfs(node.left, row + 1, col - 1);
    dfs(node.right, row + 1, col + 1);
  };
  dfs(root, 0, 0);
  nodes.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  const ans = [];
  let prevCol = Infinity;
  for (let i = 0; i < nodes.length; i++) {
    const [col, , val] = nodes[i];
    if (col !== prevCol) {
      ans.push([val]);
      prevCol = col;
    } else {
      ans[ans.length - 1].push(val);
    }
  }
  return ans;
};
if (require.main === module) {
  const fs = require('fs');
  function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val);
    this.left = (left === undefined ? null : left);
    this.right = (right === undefined ? null : right);
  }
  const buildTree = (arr) => {
    if (!arr || arr.length === 0 || arr[0] === null) return null;
    const root = new TreeNode(arr[0]);
    const q = [root];
    let idx = 1;
    let head = 0;
    while (head < q.length && idx < arr.length) {
      const cur = q[head++];
      if (idx < arr.length && arr[idx] !== null) {
        cur.left = new TreeNode(arr[idx]);
        q.push(cur.left);
      }
      idx++;
      if (idx < arr.length && arr[idx] !== null) {
        cur.right = new TreeNode(arr[idx]);
        q.push(cur.right);
      }
      idx++;
    }
    return root;
  };
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const arr = JSON.parse(lines[0]);
    console.log(JSON.stringify(verticalTraversal(buildTree(arr))));
  }
}
module.exports = verticalTraversal;
