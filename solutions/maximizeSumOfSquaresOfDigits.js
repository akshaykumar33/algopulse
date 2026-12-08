var maxSumOfSquares = function(num, sum) {
  if (sum > 9 * num) return '';
  const out = new Array(num);
  let rem = sum;
  for (let i = 0; i < num; i++) {
    const d = rem < 9 ? rem : 9;
    out[i] = String(d);
    rem -= d;
  }
  return out.join('');
};
