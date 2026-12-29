var postorderTraversal = function(root) {
  const res = [];
  const st = [];
  let cur = root;
  let prev = null;
  while (cur !== null || st.length > 0) {
    while (cur !== null) {
      st.push(cur);
      cur = cur.left;
    }
    const top = st[st.length - 1];
    if (top.right !== null && top.right !== prev) {
      cur = top.right;
    } else {
      res.push(top.val);
      prev = st.pop();
    }
  }
  return res;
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
    { input: [buildTree([1, null, 2, 3])], expected: [3, 2, 1] },
    { input: [buildTree([1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9])], expected: [4, 6, 7, 5, 2, 9, 8, 3, 1] },
    { input: [buildTree([])], expected: [] },
    { input: [buildTree([1])], expected: [1] }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = postorderTraversal(...tests[i].input);
    if (JSON.stringify(got) === JSON.stringify(tests[i].expected)) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`binaryTreePostorderTraversal: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = postorderTraversal;
