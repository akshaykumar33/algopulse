var smallestSufficientTeam = function(req_skills, people) {
  const m = req_skills.length;
  const idx = new Map();
  for (let i = 0; i < m; i++) idx.set(req_skills[i], i);
  const full = (1 << m) - 1;
  const n = people.length;
  const pmask = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    let mask = 0;
    for (const s of people[i]) {
      const bit = idx.get(s);
      if (bit !== undefined) mask |= 1 << bit;
    }
    pmask[i] = mask;
  }
  const dp = new Array(full + 1).fill(null);
  dp[0] = [];
  for (let i = 0; i < n; i++) {
    const pm = pmask[i];
    if (pm === 0) continue;
    for (let mask = 0; mask <= full; mask++) {
      const cur = dp[mask];
      if (cur === null) continue;
      const nm = mask | pm;
      if (nm === mask) continue;
      if (dp[nm] === null || cur.length + 1 < dp[nm].length) {
        dp[nm] = cur.concat(i);
      }
    }
  }
  return dp[full];
};
