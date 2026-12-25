var remainingMethods = function(n, k, invocations) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < invocations.length; i++) {
    adj[invocations[i][0]].push(invocations[i][1]);
  }

  const susp = new Uint8Array(n);
  const queue = [k];
  susp[k] = 1;
  let head = 0;
  while (head < queue.length) {
    const u = queue[head++];
    const nexts = adj[u];
    for (let i = 0; i < nexts.length; i++) {
      const v = nexts[i];
      if (!susp[v]) {
        susp[v] = 1;
        queue.push(v);
      }
    }
  }

  let blocked = false;
  for (let i = 0; i < invocations.length; i++) {
    const a = invocations[i][0];
    const b = invocations[i][1];
    if (!susp[a] && susp[b]) {
      blocked = true;
      break;
    }
  }

  const ans = [];
  for (let i = 0; i < n; i++) {
    if (blocked || !susp[i]) {
      ans.push(i);
    }
  }
  return ans;
};

module.exports = remainingMethods;
