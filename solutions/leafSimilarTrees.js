var leafSimilar = function(root1, root2) {
  const collect = (root, out) => {
    if (!root) return;
    const st = [root];
    while (st.length > 0) {
      const node = st.pop();
      if (!node.left && !node.right) {
        out.push(node.val);
      } else {
        if (node.right) st.push(node.right);
        if (node.left) st.push(node.left);
      }
    }
  };
  const a = [];
  const b = [];
  collect(root1, a);
  collect(root2, b);
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
};
