var escapeGhosts = function(ghosts, target) {
  const tx = target[0];
  const ty = target[1];
  const my = Math.abs(tx) + Math.abs(ty);
  for (let i = 0; i < ghosts.length; i++) {
    const d = Math.abs(ghosts[i][0] - tx) + Math.abs(ghosts[i][1] - ty);
    if (d <= my) return false;
  }
  return true;
};
