function TreeNode(val, left, right) {
  this.val = (val === undefined ? 0 : val);
  this.left = (left === undefined ? null : left);
  this.right = (right === undefined ? null : right);
}

var findTilt = function(root) {
  if (!root) return 0;
  const order = [];
  const stack = [root];
  while (stack.length > 0) {
    const node = stack.pop();
    order.push(node);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  const sums = new Map();
  let ans = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const ls = node.left ? sums.get(node.left) : 0;
    const rs = node.right ? sums.get(node.right) : 0;
    ans += Math.abs(ls - rs);
    sums.set(node, ls + rs + node.val);
  }
  return ans;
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
    { input: [build([1, 2, 3])], expected: 1 },
    { input: [build([4, 2, 9, 3, 5, null, 7])], expected: 15 },
    { input: [build([21, 7, 14, 1, 1, 2, 2, 3, 3])], expected: 9 },
    { input: [null], expected: 0 }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = findTilt(...t.input);
    const ok = got === t.expected;
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = findTilt;
