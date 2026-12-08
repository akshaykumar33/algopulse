var colorTheArray = function(n, queries) {
  const colors = new Int32Array(n);
  const m = queries.length;
  const ans = new Array(m);
  let cnt = 0;
  for (let i = 0; i < m; i++) {
    const idx = queries[i][0];
    const col = queries[i][1];
    const old = colors[idx];
    if (old !== col) {
      if (old !== 0) {
        if (idx > 0 && colors[idx - 1] === old) cnt--;
        if (idx + 1 < n && colors[idx + 1] === old) cnt--;
      }
      colors[idx] = col;
      if (col !== 0) {
        if (idx > 0 && colors[idx - 1] === col) cnt++;
        if (idx + 1 < n && colors[idx + 1] === col) cnt++;
      }
    }
    ans[i] = cnt;
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(colorTheArray(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = colorTheArray;
