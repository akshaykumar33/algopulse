var isUnivalTree = function(root) {
  if (!root) return true;
  const val = root.val;
  const stack = [root];
  while (stack.length > 0) {
    const node = stack.pop();
    if (node.val !== val) return false;
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  return true;
};

if (require.main === module) {
  function TreeNode(val, left, right) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  }
  const build = (arr) => {
    if (!arr.length || arr[0] === null) return null;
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
    { input: [build([1, 1, 1, 1, 1, null, 1])], expected: true },
    { input: [build([2, 2, 2, 5, 2])], expected: false },
    { input: [build([7])], expected: true }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = isUnivalTree(...tests[i].input);
    const ok = got === tests[i].expected;
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`univaluedBinaryTree: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = isUnivalTree;
