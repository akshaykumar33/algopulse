var findMismatchedSegments = function(s1, s2) {
  const n = s1.length;
  const res = [];
  let start = -1;

  for (let i = 0; i <= n; i++) {
    if (i < n && s1[i] !== s2[i]) {
      if (start === -1) start = i;
    } else {
      if (start !== -1) {
        res.push([s1.slice(start, i), s2.slice(start, i)]);
        start = -1;
      }
    }
  }

  return res;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(findMismatchedSegments(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = findMismatchedSegments;
