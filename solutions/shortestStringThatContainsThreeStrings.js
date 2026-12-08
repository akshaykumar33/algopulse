var minimumString = function(a, b, c) {
  function merge(x, y) {
    if (x.includes(y)) return x;
    const lim = Math.min(x.length, y.length);
    for (let k = lim; k >= 1; k--) {
      if (x.endsWith(y.slice(0, k))) return x + y.slice(k);
    }
    return x + y;
  }

  const arr = [a, b, c];
  const perms = [
    [0, 1, 2],
    [0, 2, 1],
    [1, 0, 2],
    [1, 2, 0],
    [2, 0, 1],
    [2, 1, 0]
  ];

  let ans = '';
  for (const [i, j, k] of perms) {
    const s = merge(merge(arr[i], arr[j]), arr[k]);
    if (ans === '' || s.length < ans.length || (s.length === ans.length && s < ans)) {
      ans = s;
    }
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 3) {
      console.log(JSON.stringify(minimumString(JSON.parse(lines[i]), JSON.parse(lines[i + 1]), JSON.parse(lines[i + 2]))));
    }
  }
}

module.exports = minimumString;
