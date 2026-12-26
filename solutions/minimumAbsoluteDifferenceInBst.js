function TreeNode(val, left, right) {
  this.val = (val === undefined ? 0 : val);
  this.left = (left === undefined ? null : left);
  this.right = (right === undefined ? null : right);
}

var getMinimumDifference = function(root) {
  const stack = [];
  let cur = root;
  let prev = null;
  let ans = Infinity;
  while (cur !== null || stack.length > 0) {
    while (cur !== null) {
      stack.push(cur);
      cur = cur.left;
    }
    cur = stack.pop();
    if (prev !== null) {
      const diff = cur.val - prev;
      if (diff < ans) ans = diff;
    }
    prev = cur.val;
    cur = cur.right;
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
    { input: [build([4, 2, 6, 1, 3])], expected: 1 },
    { input: [build([1, 0, 48, null, null, 12, 49])], expected: 1 }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = getMinimumDifference(...t.input);
    const ok = got === t.expected;
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = getMinimumDifference;
