var canReachCorner = function(xCorner, yCorner, circles) {
  const n = circles.length;
  const inCircle = (x, y, cx, cy, r) => {
    const dx = BigInt(x - cx), dy = BigInt(y - cy), br = BigInt(r);
    return dx * dx + dy * dy <= br * br;
  };
  const inRect = (x, y) => x >= 0 && x <= xCorner && y >= 0 && y <= yCorner;
  const vis = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const [cx, cy, r] = circles[i];
    if (inCircle(0, 0, cx, cy, r) || inCircle(xCorner, yCorner, cx, cy, r)) return false;
  }
  const touchesTopOrLeft = (cx, cy, r) => {
    return (Math.abs(cx) <= r && cy >= 0 && cy <= yCorner) ||
           (Math.abs(cy - yCorner) <= r && cx >= 0 && cx <= xCorner) ||
           inCircle(0, yCorner, cx, cy, r);
  };
  const touchesBotOrRight = (cx, cy, r) => {
    return (Math.abs(cy) <= r && cx >= 0 && cx <= xCorner) ||
           (Math.abs(cx - xCorner) <= r && cy >= 0 && cy <= yCorner) ||
           inCircle(xCorner, 0, cx, cy, r);
  };
  const intersectInRect = (i, j) => {
    const [x1, y1, r1] = circles[i];
    const [x2, y2, r2] = circles[j];
    const dx = BigInt(x1 - x2), dy = BigInt(y1 - y2), sr = BigInt(r1 + r2);
    if (dx * dx + dy * dy > sr * sr) return false;
    return (x1 * r2 + x2 * r1) <= (r1 + r2) * xCorner &&
           (y1 * r2 + y2 * r1) <= (r1 + r2) * yCorner;
  };
  for (let i = 0; i < n; i++) {
    if (vis[i]) continue;
    const [cx, cy, r] = circles[i];
    if (!touchesTopOrLeft(cx, cy, r)) continue;
    const q = [i];
    vis[i] = 1;
    for (let qh = 0; qh < q.length; qh++) {
      const u = q[qh];
      const [ux, uy, ur] = circles[u];
      if (touchesBotOrRight(ux, uy, ur)) return false;
      for (let v = 0; v < n; v++) {
        if (!vis[v] && intersectInRect(u, v)) {
          vis[v] = 1;
          q.push(v);
        }
      }
    }
  }
  return true;
};
