var maxSumBST = function(root) {
  if (root === null) return 0;

  const nodes = [root];
  const left = [-1];
  const right = [-1];
  const stk = [0];

  while (stk.length > 0) {
    const id = stk.pop();
    const cur = nodes[id];
    if (cur.left !== null) {
      const lid = nodes.length;
      nodes.push(cur.left);
      left.push(-1);
      right.push(-1);
      left[id] = lid;
      stk.push(lid);
    }
    if (cur.right !== null) {
      const rid = nodes.length;
      nodes.push(cur.right);
      left.push(-1);
      right.push(-1);
      right[id] = rid;
      stk.push(rid);
    }
  }

  const m = nodes.length;
  const isBst = new Uint8Array(m);
  const minV = new Int32Array(m);
  const maxV = new Int32Array(m);
  const sumV = new Int32Array(m);
  let ans = 0;

  for (let id = m - 1; id >= 0; id--) {
    const v = nodes[id].val;
    const lid = left[id];
    const rid = right[id];

    const lOk = lid === -1 || isBst[lid] === 1;
    const rOk = rid === -1 || isBst[rid] === 1;
    const lMax = lid === -1 ? -1000000000 : maxV[lid];
    const rMin = rid === -1 ? 1000000000 : minV[rid];

    if (lOk && rOk && lMax < v && v < rMin) {
      isBst[id] = 1;
      minV[id] = lid === -1 ? v : minV[lid];
      maxV[id] = rid === -1 ? v : maxV[rid];
      const s = (lid === -1 ? 0 : sumV[lid]) + (rid === -1 ? 0 : sumV[rid]) + v;
      sumV[id] = s;
      if (s > ans) ans = s;
    }
  }

  return ans;
};
