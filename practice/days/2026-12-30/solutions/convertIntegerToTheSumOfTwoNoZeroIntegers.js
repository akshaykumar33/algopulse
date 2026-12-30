var getNoZeroIntegers = function(n) {
  const hasZero = (x) => {
    while (x > 0) {
      if (x % 10 === 0) return true;
      x = Math.floor(x / 10);
    }
    return false;
  };
  for (let a = 1; a < n; a++) {
    const b = n - a;
    if (!hasZero(a) && !hasZero(b)) return [a, b];
  }
  return [];
};
