var punishmentNumber = function(n) {
  const canPartition = (s, idx, curSum, target) => {
    if (idx === s.length) return curSum === target;
    let num = 0;
    for (let i = idx; i < s.length; i++) {
      num = num * 10 + (s.charCodeAt(i) - 48);
      if (curSum + num > target) break;
      if (canPartition(s, i + 1, curSum + num, target)) return true;
    }
    return false;
  };

  let ans = 0;
  for (let i = 1; i <= n; i++) {
    const sq = i * i;
    if (canPartition(sq.toString(), 0, 0, i)) {
      ans += sq;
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
      console.log(JSON.stringify(punishmentNumber(JSON.parse(lines[i]))));
    }
  }
}

module.exports = punishmentNumber;
