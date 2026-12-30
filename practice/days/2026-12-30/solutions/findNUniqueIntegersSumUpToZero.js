var sumZero = function(n) {
  const res = [];
  for (let i = 1; i <= (n >> 1); i++) {
    res.push(i, -i);
  }
  if (n & 1) {
    res.push(0);
  }
  return res;
};
