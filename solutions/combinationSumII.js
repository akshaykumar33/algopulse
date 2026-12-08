var combinationSum2 = function(candidates, target) {
  candidates.sort((a, b) => a - b);
  const res = [];
  const cur = [];
  const dfs = (start, rem) => {
    if (rem === 0) {
      res.push(cur.slice());
      return;
    }
    for (let i = start; i < candidates.length; i++) {
      if (i > start && candidates[i] === candidates[i - 1]) continue;
      if (candidates[i] > rem) break;
      cur.push(candidates[i]);
      dfs(i + 1, rem - candidates[i]);
      cur.pop();
    }
  };
  dfs(0, target);
  return res;
};
