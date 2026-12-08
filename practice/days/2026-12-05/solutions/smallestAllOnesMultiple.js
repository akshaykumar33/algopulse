var minAllOneMultiple = function(k) {
  if (k % 2 === 0 || k % 5 === 0) return -1;
  let rem = 1 % k;
  let len = 1;
  while (rem !== 0) {
    rem = (rem * 10 + 1) % k;
    len++;
  }
  return len;
};
