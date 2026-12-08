var minCharacters = function(a, b) {
  const fa = new Int32Array(26);
  const fb = new Int32Array(26);
  const na = a.length;
  const nb = b.length;
  for (let i = 0; i < na; i++) fa[a.charCodeAt(i) - 97]++;
  for (let i = 0; i < nb; i++) fb[b.charCodeAt(i) - 97]++;

  let ans = na + nb;
  for (let c = 0; c < 26; c++) {
    const cost = na - fa[c] + (nb - fb[c]);
    if (cost < ans) ans = cost;
  }

  let pa = fa[0];
  let pb = fb[0];
  for (let c = 1; c < 26; c++) {
    const cost1 = na - pa + pb;
    const cost2 = nb - pb + pa;
    if (cost1 < ans) ans = cost1;
    if (cost2 < ans) ans = cost2;
    pa += fa[c];
    pb += fb[c];
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(minCharacters(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = minCharacters;
