var isRectangleCover = function(rectangles) {
  const SHIFT = 100000;
  const BASE = 200001;
  const key = (x, y) => (x + SHIFT) * BASE + (y + SHIFT);
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let area = 0;
  const corners = new Set();
  const toggle = (k) => {
    if (corners.has(k)) corners.delete(k);
    else corners.add(k);
  };
  for (let i = 0; i < rectangles.length; i++) {
    const r = rectangles[i];
    const x1 = r[0];
    const y1 = r[1];
    const x2 = r[2];
    const y2 = r[3];
    if (x1 < minX) minX = x1;
    if (y1 < minY) minY = y1;
    if (x2 > maxX) maxX = x2;
    if (y2 > maxY) maxY = y2;
    area += (x2 - x1) * (y2 - y1);
    toggle(key(x1, y1));
    toggle(key(x1, y2));
    toggle(key(x2, y1));
    toggle(key(x2, y2));
  }
  if (area !== (maxX - minX) * (maxY - minY)) return false;
  if (corners.size !== 4) return false;
  return (
    corners.has(key(minX, minY)) &&
    corners.has(key(minX, maxY)) &&
    corners.has(key(maxX, minY)) &&
    corners.has(key(maxX, maxY))
  );
};
