var mergeTrees = function(root1, root2) {
  if (!root1) return root2;
  if (!root2) return root1;
  const node = new TreeNode(root1.val + root2.val);
  node.left = mergeTrees(root1.left, root2.left);
  node.right = mergeTrees(root1.right, root2.right);
  return node;
};

if (require.main === module) {
  global.TreeNode = function(val, left, right) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  };
  const arrayToTree = (arr) => {
    if (!arr || arr.length === 0 || arr[0] === null) return null;
    const root = new TreeNode(arr[0]);
    const q = [root];
    let head = 0;
    let i = 1;
    while (head < q.length && i < arr.length) {
      const cur = q[head++];
      if (i < arr.length && arr[i] !== null) {
        cur.left = new TreeNode(arr[i]);
        q.push(cur.left);
      }
      i++;
      if (i < arr.length && arr[i] !== null) {
        cur.right = new TreeNode(arr[i]);
        q.push(cur.right);
      }
      i++;
    }
    return root;
  };
  const treeToArray = (root) => {
    if (!root) return [];
    const res = [];
    const q = [root];
    let head = 0;
    while (head < q.length) {
      const cur = q[head++];
      if (cur !== null) {
        res.push(cur.val);
        q.push(cur.left || null);
        q.push(cur.right || null);
      } else {
        res.push(null);
      }
    }
    while (res.length > 0 && res[res.length - 1] === null) res.pop();
    return res;
  };
  const testCases = [
    { input: [[1, 3, 2, 5], [2, 1, 3, null, 4, null, 7]], expected: [3, 4, 5, 5, 4, null, 7] },
    { input: [[1], [1, 2]], expected: [2, 2] }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = treeToArray(mergeTrees(arrayToTree(tc.input[0]), arrayToTree(tc.input[1])));
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(actual)}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = mergeTrees;
