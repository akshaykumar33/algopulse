var isMatch = function(s, p) {
  let si = 0, pi = 0, star = -1, match = 0;
  while (si < s.length) {
    if (pi < p.length && (p[pi] === '?' || p[pi] === s[si])) {
      si++;
      pi++;
    } else if (pi < p.length && p[pi] === '*') {
      star = pi++;
      match = si;
    } else if (star !== -1) {
      pi = star + 1;
      si = ++match;
    } else {
      return false;
    }
  }
  while (pi < p.length && p[pi] === '*') pi++;
  return pi === p.length;
};
