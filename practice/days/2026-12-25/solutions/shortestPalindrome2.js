var shortestPalindrome = function(s) {
  const n = s.length;
  if (n <= 1) return s;
  const rev = s.split('').reverse().join('');
  const t = s + '#' + rev;
  const m = t.length;
  const pi = new Int32Array(m);
  for (let i = 1; i < m; i++) {
    let j = pi[i - 1];
    while (j > 0 && t[i] !== t[j]) j = pi[j - 1];
    if (t[i] === t[j]) j++;
    pi[i] = j;
  }
  return rev.slice(0, n - pi[m - 1]) + s;
};

module.exports = shortestPalindrome;
