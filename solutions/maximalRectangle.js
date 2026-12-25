var maximalRectangle = function(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const heights = new Int32Array(cols);
  let best = 0;

  for (let r = 0; r < rows; r++) {
    const row = matrix[r];
    for (let c = 0; c < cols; c++) {
      heights[c] = row[c] === '1' ? heights[c] + 1 : 0;
    }
    const stack = [-1];
    for (let c = 0; c <= cols; c++) {
      const h = c === cols ? 0 : heights[c];
      while (stack.length > 1 && heights[stack[stack.length - 1]] > h) {
        const top = stack.pop();
        const width = c - stack[stack.length - 1] - 1;
        const area = heights[top] * width;
        if (area > best) best = area;
      }
      stack.push(c);
    }
  }

  return best;
};

module.exports = maximalRectangle;
