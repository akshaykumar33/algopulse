var amountOfTime = function(root, start) {
  const adj = new Map();
  const build = (node, par) => {
    if (!node) return;
    const list = [];
    if (par) list.push(par.val);
    if (node.left) {
      list.push(node.left.val);
      build(node.left, node);
    }
    if (node.right) {
      list.push(node.right.val);
      build(node.right, node);
    }
    adj.set(node.val, list);
  };
  build(root, null);
  const vis = new Set([start]);
  let q = [start];
  let mins = -1;
  while (q.length > 0) {
    mins++;
    const nq = [];
    for (let i = 0; i < q.length; i++) {
      const nb = adj.get(q[i]);
      for (let j = 0; j < nb.length; j++) {
        if (!vis.has(nb[j])) {
          vis.add(nb[j]);
          nq.push(nb[j]);
        }
      }
    }
    q = nq;
  }
  return mins;
};
