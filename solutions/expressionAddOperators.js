var addOperators = function(num, target) {
  const res = [];
  const n = num.length;

  function dfs(idx, expr, val, prev) {
    if (idx === n) {
      if (val === target) res.push(expr);
      return;
    }
    for (let i = idx; i < n; i++) {
      if (i > idx && num[idx] === '0') break;
      const sub = num.slice(idx, i + 1);
      const cur = Number(sub);
      if (idx === 0) {
        dfs(i + 1, sub, cur, cur);
      } else {
        dfs(i + 1, expr + '+' + sub, val + cur, cur);
        dfs(i + 1, expr + '-' + sub, val - cur, -cur);
        dfs(i + 1, expr + '*' + sub, val - prev + prev * cur, prev * cur);
      }
    }
  }

  dfs(0, '', 0, 0);
  return res;
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const parsed = JSON.parse(raw);
      console.log(JSON.stringify(addOperators(parsed[0], parsed[1])));
    }
  } catch (e) {}
}

module.exports = addOperators;
