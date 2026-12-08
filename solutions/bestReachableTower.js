var bestTower = function(towers, center, radius) {
  let bx = -1;
  let by = -1;
  let bq = -1;
  const cx = center[0];
  const cy = center[1];
  for (let i = 0; i < towers.length; i++) {
    const x = towers[i][0];
    const y = towers[i][1];
    const q = towers[i][2];
    const d = Math.abs(x - cx) + Math.abs(y - cy);
    if (d <= radius) {
      if (q > bq || (q === bq && (x < bx || (x === bx && y < by)))) {
        bq = q;
        bx = x;
        by = y;
      }
    }
  }
  return [bx, by];
};
