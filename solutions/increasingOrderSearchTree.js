var increasingBST = function(root) {
  const dummy = { val: 0, left: null, right: null };
  let cur = dummy;
  const st = [];
  let node = root;
  while (node !== null || st.length > 0) {
    while (node !== null) {
      st.push(node);
      node = node.left;
    }
    node = st.pop();
    node.left = null;
    cur.right = node;
    cur = node;
    node = node.right;
  }
  return dummy.right;
};
