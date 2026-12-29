var invertTree = function(root) {
  if (root === null) return null;
  const st = [root];
  while (st.length > 0) {
    const node = st.pop();
    const tmp = node.left;
    node.left = node.right;
    node.right = tmp;
    if (node.left !== null) st.push(node.left);
    if (node.right !== null) st.push(node.right);
  }
  return root;
};

if (require.main === module) {
  function TreeNode(val, left, right) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  }
  const buildTree = (arr) => {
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
    if (root === null) return [];
    const res = [];
    const q = [root];
    let head = 0;
    while (head < q.length) {
      const cur = q[head++];
      if (cur !== null) {
        res.push(cur.val);
        q.push(cur.left);
        q.push(cur.right);
      } else {
        res.push(null);
      }
    }
    while (res.length > 0 && res[res.length - 1] === null) res.pop();
    return res;
  };
  const tests = [
    { input: [buildTree([4, 2, 7, 1, 3, 6, 9])], expected: [4, 7, 2, 9, 6, 3, 1] },
    { input: [buildTree([2, 1, 3])], expected: [2, 3, 1] },
    { input: [buildTree([])], expected: [] }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = treeToArray(invertTree(...tests[i].input));
    if (JSON.stringify(got) === JSON.stringify(tests[i].expected)) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`invertBinaryTree: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = invertTree;
