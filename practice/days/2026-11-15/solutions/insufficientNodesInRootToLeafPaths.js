var sufficientSubset = function(root, limit) {
  if (!root) return null;
  const dummy = { left: root, right: null };
  const st = [[root, dummy, 0, 0, false]];
  while (st.length > 0) {
    const top = st[st.length - 1];
    const node = top[0];
    const parent = top[1];
    const dir = top[2];
    const sum = top[3] + node.val;
    if (!top[4]) {
      if (!node.left && !node.right) {
        st.pop();
        if (sum < limit) {
          if (dir === 0) parent.left = null;
          else parent.right = null;
        }
        continue;
      }
      top[4] = true;
      if (node.right) st.push([node.right, node, 1, sum, false]);
      if (node.left) st.push([node.left, node, 0, sum, false]);
    } else {
      st.pop();
      if (!node.left && !node.right) {
        if (dir === 0) parent.left = null;
        else parent.right = null;
      }
    }
  }
  return dummy.left;
};

if (require.main === module) {
  const fs = require('fs');
  function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val);
    this.left = (left === undefined ? null : left);
    this.right = (right === undefined ? null : right);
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
  const serializeTree = (root) => {
    if (!root) return [];
    const res = [];
    const q = [root];
    let head = 0;
    while (head < q.length) {
      const node = q[head++];
      if (node) {
        res.push(node.val);
        q.push(node.left);
        q.push(node.right);
      } else {
        res.push(null);
      }
    }
    while (res.length > 0 && res[res.length - 1] === null) res.pop();
    return res;
  };
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      const tree = buildTree(JSON.parse(lines[i]));
      console.log(JSON.stringify(serializeTree(sufficientSubset(tree, JSON.parse(lines[i + 1])))));
    }
  }
}

module.exports = sufficientSubset;
