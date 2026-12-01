var substringXorQueries = function(s, queries) {
  const map = new Map();
  const n = s.length;

  for (let i = 0; i < n; i++) {
    if (s[i] === '0') {
      if (!map.has(0)) {
        map.set(0, [i, i]);
      }
    } else {
      let val = 0;
      const limit = Math.min(30, n - i);
      for (let len = 1; len <= limit; len++) {
        val = (val << 1) | (s.charCodeAt(i + len - 1) - 48);
        if (!map.has(val)) {
          map.set(val, [i, i + len - 1]);
        }
      }
    }
  }

  const ans = [];
  for (let i = 0; i < queries.length; i++) {
    const target = (queries[i][0] ^ queries[i][1]) >>> 0;
    const res = map.get(target);
    ans.push(res ? res : [-1, -1]);
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(substringXorQueries(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = substringXorQueries;
