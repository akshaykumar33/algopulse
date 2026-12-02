var getSmallestString = function(s, k) {
  const n = s.length;
  const res = new Array(n);
  let rem = k;
  for (let i = 0; i < n; i++) {
    const cur = s.charCodeAt(i) - 97;
    for (let c = 0; c < 26; c++) {
      const diff = Math.abs(cur - c);
      const cost = Math.min(diff, 26 - diff);
      if (cost <= rem) {
        rem -= cost;
        res[i] = String.fromCharCode(97 + c);
        break;
      }
    }
  }
  return res.join('');
};
