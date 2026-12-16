var smallestMissingValueSubtree = function(parents, nums) {
  const n = parents.length;
  const ans = new Array(n).fill(1);
  let idx1 = -1;
  for (let i = 0; i < n; i++) {
    if (nums[i] === 1) { idx1 = i; break; }
  }
  if (idx1 === -1) return ans;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parents[i]].push(i);
  const seen = new Uint8Array(100005);
  const vis = new Uint8Array(n);
  let mex = 1;
  let cur = idx1;
  while (cur !== -1) {
    const st = [cur];
    vis[cur] = 1;
    while (st.length > 0) {
      const u = st.pop();
      seen[nums[u]] = 1;
      for (let i = 0; i < children[u].length; i++) {
        const v = children[u][i];
        if (!vis[v]) {
          vis[v] = 1;
          st.push(v);
        }
      }
    }
    while (seen[mex]) mex++;
    ans[cur] = mex;
    cur = parents[cur];
  }
  return ans;
};
