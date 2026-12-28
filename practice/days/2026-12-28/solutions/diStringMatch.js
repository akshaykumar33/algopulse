var diStringMatch = function(s) {
  const n = s.length;
  let lo = 0;
  let hi = n;
  const res = new Array(n + 1);
  for (let i = 0; i < n; i++) {
    if (s[i] === 'I') res[i] = lo++;
    else res[i] = hi--;
  }
  res[n] = lo;
  return res;
};

if (require.main === module) {
  const check = (s, p) => {
    if (p.length !== s.length + 1) return false;
    const seen = new Set(p);
    if (seen.size !== s.length + 1) return false;
    for (const v of p) if (v < 0 || v > s.length) return false;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === 'I' && !(p[i] < p[i + 1])) return false;
      if (s[i] === 'D' && !(p[i] > p[i + 1])) return false;
    }
    return true;
  };
  const tests = ['IDID', 'III', 'DDI', 'I', 'D', 'DIDIDID'];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = diStringMatch(tests[i]);
    if (check(tests[i], got)) pass++;
    else console.log('FAIL', tests[i], got);
  }
  console.log(`diStringMatch: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = diStringMatch;
