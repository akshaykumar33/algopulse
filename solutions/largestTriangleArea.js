var largestTriangleArea = function(points) {
  const n = points.length;
  let best = 0;
  for (let i = 0; i < n; i++) {
    const x1 = points[i][0];
    const y1 = points[i][1];
    for (let j = i + 1; j < n; j++) {
      const dx1 = points[j][0] - x1;
      const dy1 = points[j][1] - y1;
      for (let k = j + 1; k < n; k++) {
        const dx2 = points[k][0] - x1;
        const dy2 = points[k][1] - y1;
        const area2 = Math.abs(dx1 * dy2 - dx2 * dy1);
        if (area2 > best) best = area2;
      }
    }
  }
  return best * 0.5;
};
