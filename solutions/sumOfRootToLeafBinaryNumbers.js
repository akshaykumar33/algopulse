var sumRootToLeaf = function(root) {
  if (!root) return 0;
  let ans = 0;
  const stack = [[root, root.val]];
  while (stack.length > 0) {
    const [node, val] = stack.pop();
    if (!node.left && !node.right) {
      ans += val;
    } else {
      if (node.left) stack.push([node.left, (val << 1) | node.left.val]);
      if (node.right) stack.push([node.right, (val << 1) | node.right.val]);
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
    { input: [build([1, 0, 1, 0, 1, 0, 1])], expected: 22 },
    { input: [build([0])], expected: 0 },
    { input: [build([1])], expected: 1 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = sumRootToLeaf(...tests[i].input);
    const ok = got === tests[i].expected;
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`sumOfRootToLeafBinaryNumbers: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = sumRootToLeaf;
