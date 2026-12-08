var maxCount = function(banned, n, maxSum) {
  const ban = new Uint8Array(n + 1);
  for (let i = 0; i < banned.length; i++) {
    if (banned[i] <= n) ban[banned[i]] = 1;
  }
  let sum = 0;
  let cnt = 0;
  for (let i = 1; i <= n; i++) {
    if (ban[i]) continue;
    if (sum + i > maxSum) break;
    sum += i;
    cnt++;
  }
  return cnt;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 3) {
      console.log(JSON.stringify(maxCount(JSON.parse(lines[i]), JSON.parse(lines[i + 1]), JSON.parse(lines[i + 2]))));
    }
  }
}

module.exports = maxCount;
