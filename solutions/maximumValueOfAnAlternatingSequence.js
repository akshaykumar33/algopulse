var maximumValue = function(n, s, m) {
  const up = Math.floor(n / 2);
  if (up === 0) return s;
  return s + up * m - (up - 1);
};
