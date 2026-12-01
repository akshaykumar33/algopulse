var minFallingPathSum = function(grid) {
  const n = grid.length;
  let min1 = 0, idx1 = -1, min2 = 0;
  for (let i = 0; i < n; i++) {
    let nMin1 = Infinity, nIdx1 = -1, nMin2 = Infinity;
    const row = grid[i];
    for (let j = 0; j < n; j++) {
      const cur = row[j] + (j === idx1 ? min2 : min1);
      if (cur < nMin1) {
        nMin2 = nMin1;
        nMin1 = cur;
        nIdx1 = j;
      } else if (cur < nMin2) {
        nMin2 = cur;
      }
    }
    min1 = nMin1;
    idx1 = nIdx1;
    min2 = nMin2;
  }
  return min1;
};
var solve = minFallingPathSum;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = minFallingPathSum;
