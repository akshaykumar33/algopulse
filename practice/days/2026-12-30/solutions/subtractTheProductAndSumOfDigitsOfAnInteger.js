var subtractProductAndSum = function(n) {
  let prod = 1;
  let sum = 0;
  while (n > 0) {
    const d = n % 10;
    prod *= d;
    sum += d;
    n = (n - d) / 10;
  }
  return prod - sum;
};
