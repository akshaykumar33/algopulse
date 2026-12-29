var diameterOfBinaryTree = function(root) {
  if (!root) return 0;
  let ans = 0;
  const h = new Map();
  const st = [[root, 0]];
  while (st.length > 0) {
    const top = st.pop();
    const node = top[0];
    if (top[1] === 0) {
      st.push([node, 1]);
      if (node.left) st.push([node.left, 0]);
      if (node.right) st.push([node.right, 0]);
    } else {
      const lh = node.left ? h.get(node.left) : 0;
      const rh = node.right ? h.get(node.right) : 0;
      if (lh + rh > ans) ans = lh + rh;
      h.set(node, (lh > rh ? lh : rh) + 1);
    }
  }
  return ans;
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
  const tests = [
    { input: [buildTree([1, 2, 3, 4, 5])], expected: 3 },
    { input: [buildTree([1, 2])], expected: 1 },
    { input: [buildTree([1])], expected: 0 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = diameterOfBinaryTree(...tests[i].input);
    if (got === tests[i].expected) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`diameterOfBinaryTree: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = diameterOfBinaryTree;
