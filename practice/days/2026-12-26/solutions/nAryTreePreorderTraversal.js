function _Node(val, children) {
  this.val = val;
  this.children = children || [];
}

var preorder = function(root) {
  if (!root) return [];
  const res = [];
  const stack = [root];
  while (stack.length > 0) {
    const node = stack.pop();
    res.push(node.val);
    const ch = node.children;
    if (ch) {
      for (let i = ch.length - 1; i >= 0; i--) {
        if (ch[i]) stack.push(ch[i]);
      }
    }
  }
  return res;
};

if (require.main === module) {
  const build = (arr) => {
    if (!arr.length || arr[0] === null) return null;
    const root = new _Node(arr[0], []);
    const q = [root];
    let head = 0;
    let i = 2;
    while (head < q.length && i < arr.length) {
      const parent = q[head++];
      while (i < arr.length && arr[i] !== null) {
        const child = new _Node(arr[i], []);
        parent.children.push(child);
        q.push(child);
        i++;
      }
      i++;
    }
    return root;
  };
  const tests = [
    { input: [build([1, null, 3, 2, 4, null, 5, 6])], expected: [1, 3, 5, 6, 2, 4] },
    { input: [build([1, null, 2, 3, 4, 5, null, null, 6, 7, null, 8, null, 9, 10, null, null, 11, null, 12, null, 13, null, null, 14])], expected: [1, 2, 3, 6, 7, 11, 14, 4, 8, 12, 5, 9, 13, 10] },
    { input: [null], expected: [] }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = preorder(...t.input);
    const ok = JSON.stringify(got) === JSON.stringify(t.expected);
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = preorder;
