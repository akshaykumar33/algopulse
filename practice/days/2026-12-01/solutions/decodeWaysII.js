var numDecodings = function(s) {
  const MOD = 1000000007;
  const n = s.length;
  let dp0 = 1;
  let dp1 = s[0] === '*' ? 9 : (s[0] === '0' ? 0 : 1);

  for (let i = 1; i < n; i++) {
    const p = s[i - 1];
    const c = s[i];
    const w1 = c === '*' ? 9 : (c === '0' ? 0 : 1);
    let w2 = 0;
    if (p === '*' && c === '*') {
      w2 = 15;
    } else if (p === '*') {
      w2 = c <= '6' ? 2 : 1;
    } else if (c === '*') {
      if (p === '1') w2 = 9;
      else if (p === '2') w2 = 6;
    } else if (p !== '0') {
      const val = (p.charCodeAt(0) - 48) * 10 + (c.charCodeAt(0) - 48);
      if (val >= 10 && val <= 26) w2 = 1;
    }

    const dp2 = (dp1 * w1 + dp0 * w2) % MOD;
    dp0 = dp1;
    dp1 = dp2;
  }

  return dp1;
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const lines = raw.split(/\r?\n/).filter(Boolean);
      for (const line of lines) {
        console.log(JSON.stringify(numDecodings(JSON.parse(line))));
      }
    }
  } catch (e) {}
}

module.exports = numDecodings;
