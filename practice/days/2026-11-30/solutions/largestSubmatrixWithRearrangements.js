var largestSubmatrix = function(matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  const heights = new Int32Array(n);
  let ans = 0;

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      heights[j] = matrix[i][j] === 1 ? heights[j] + 1 : 0;
    }

    const sorted = Array.from(heights);
    sorted.sort((a, b) => b - a);

    for (let j = 0; j < n; j++) {
      const area = (j + 1) * sorted[j];
      if (area > ans) ans = area;
    }
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(largestSubmatrix(JSON.parse(lines[i]))));
    }
  }
}

module.exports = largestSubmatrix;
