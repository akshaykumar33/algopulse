var candy = function(ratings) {
  const n = ratings.length;
  const c = new Int32Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    if (ratings[i] > ratings[i - 1]) c[i] = c[i - 1] + 1;
  }
  let ans = c[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    if (ratings[i] > ratings[i + 1] && c[i] <= c[i + 1]) {
      c[i] = c[i + 1] + 1;
    }
    ans += c[i];
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const lines = raw.split(/\r?\n/).filter(Boolean);
      for (const line of lines) {
        console.log(JSON.stringify(candy(JSON.parse(line))));
      }
    }
  } catch (e) {}
}

module.exports = candy;
