var longestWPI = function(hours) {
  const n = hours.length;
  const pref = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + (hours[i] > 8 ? 1 : -1);
  }
  const st = new Int32Array(n + 1);
  let top = 0;
  st[top++] = 0;
  for (let i = 1; i <= n; i++) {
    if (pref[i] < pref[st[top - 1]]) {
      st[top++] = i;
    }
  }
  let ans = 0;
  for (let j = n; j >= 1; j--) {
    while (top > 0 && pref[j] > pref[st[top - 1]]) {
      const i = st[--top];
      if (j - i > ans) ans = j - i;
    }
    if (top === 0) break;
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(longestWPI(JSON.parse(lines[i]))));
    }
  }
}

module.exports = longestWPI;
