var minInitialStrength = function(monsters, boosts) {
  const n = monsters.length;
  const diff = new Float64Array(n + 1);
  for (let i = 0; i < boosts.length; i++) {
    const [l, r, v] = boosts[i];
    diff[l] += v;
    diff[r + 1] -= v;
  }
  const bonus = new Float64Array(n);
  let cur = 0;
  for (let i = 0; i < n; i++) {
    cur += diff[i];
    bonus[i] = cur;
  }
  let need = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (need > 0) {
      need = monsters[i] + need;
    } else {
      need = Math.max(0, monsters[i] - bonus[i]);
    }
  }
  return need;
};
