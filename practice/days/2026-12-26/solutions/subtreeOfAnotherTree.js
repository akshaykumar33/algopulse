function TreeNode(val, left, right) {
  this.val = (val === undefined ? 0 : val);
  this.left = (left === undefined ? null : left);
  this.right = (right === undefined ? null : right);
}

var isSubtree = function(root, subRoot) {
  const isSame = (a, b) => {
    if (a === null && b === null) return true;
    if (a === null || b === null) return false;
    if (a.val !== b.val) return false;
    return isSame(a.left, b.left) && isSame(a.right, b.right);
  };
  const stack = [root];
  while (stack.length > 0) {
    const node = stack.pop();
    if (!node) continue;
    if (node.val === subRoot.val && isSame(node, subRoot)) return true;
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  return false;
};

if (require.main === module) {
  const build = (arr) => {
    if (!arr.length || arr[0] === null) return null;
    const root = new TreeNode(arr[0]);
    const q = [root];
    let head = 0;
    let i = 1;
    while (head < q.length && i < arr.length) {
      const node = q[head++];
      if (i < arr.length && arr[i] !== null) {
        node.left = new TreeNode(arr[i]);
        q.push(node.left);
      }
      i++;
      if (i < arr.length && arr[i] !== null) {
        node.right = new TreeNode(arr[i]);
        q.push(node.right);
      }
      i++;
    }
    return root;
  };
  const tests = [
    { input: [build([3, 4, 5, 1, 2]), build([4, 1, 2])], expected: true },
    { input: [build([3, 4, 5, 1, 2, null, null, null, null, 0]), build([4, 1, 2])], expected: false }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = isSubtree(...t.input);
    const ok = got === t.expected;
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = isSubtree;
