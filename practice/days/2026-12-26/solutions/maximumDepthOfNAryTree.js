function _Node(val, children) {
  this.val = val;
  this.children = children || [];
}

var maxDepth = function(root) {
  if (!root) return 0;
  let ans = 0;
  const stack = [[root, 1]];
  while (stack.length > 0) {
    const [node, d] = stack.pop();
    if (d > ans) ans = d;
    const ch = node.children;
    if (ch) {
      for (let i = 0; i < ch.length; i++) {
        if (ch[i]) stack.push([ch[i], d + 1]);
      }
    }
  }
  return ans;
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
    { input: [build([1, null, 3, 2, 4, null, 5, 6])], expected: 3 },
    { input: [build([1, null, 2, 3, 4, 5, null, null, 6, 7, null, 8, null, 9, 10, null, null, 11, null, 12, null, 13, null, null, 14])], expected: 5 },
    { input: [null], expected: 0 }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = maxDepth(...t.input);
    const ok = got === t.expected;
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = maxDepth;
