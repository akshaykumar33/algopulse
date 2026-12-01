var canSeePersonsCount = function(heights) {
  const n = heights.length;
  const ans = new Array(n).fill(0);
  const stk = new Int32Array(n);
  let top = 0;
  for (let i = n - 1; i >= 0; i--) {
    const h = heights[i];
    let cnt = 0;
    while (top > 0 && stk[top - 1] < h) {
      top--;
      cnt++;
    }
    if (top > 0) cnt++;
    ans[i] = cnt;
    stk[top++] = h;
  }
  return ans;
};
var solve = canSeePersonsCount;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = canSeePersonsCount;
