var shiftDistance = function(s, t, nextCost, previousCost) {
  const cost = Array.from({ length: 26 }, () => new Float64Array(26));
  for (let a = 0; a < 26; a++) {
    for (let b = 0; b < 26; b++) {
      if (a === b) continue;
      let fwd = 0;
      let cur = a;
      while (cur !== b) {
        fwd += nextCost[cur];
        cur = (cur + 1) % 26;
      }
      let bwd = 0;
      cur = a;
      while (cur !== b) {
        bwd += previousCost[cur];
        cur = (cur + 25) % 26;
      }
      cost[a][b] = fwd < bwd ? fwd : bwd;
    }
  }
  let ans = 0;
  for (let i = 0; i < s.length; i++) {
    ans += cost[s.charCodeAt(i) - 97][t.charCodeAt(i) - 97];
  }
  return ans;
};
