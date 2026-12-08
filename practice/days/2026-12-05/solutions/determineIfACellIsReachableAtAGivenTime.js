var isReachableAtTime = function(sx, sy, fx, fy, t) {
  const dx = Math.abs(fx - sx);
  const dy = Math.abs(fy - sy);
  const d = dx > dy ? dx : dy;
  if (d === 0 && t === 1) return false;
  return t >= d;
};
