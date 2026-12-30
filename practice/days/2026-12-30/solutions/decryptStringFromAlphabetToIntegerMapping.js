var freqAlphabets = function(s) {
  const res = [];
  let i = 0;
  const n = s.length;
  while (i < n) {
    if (i + 2 < n && s[i + 2] === '#') {
      const code = Number(s.slice(i, i + 2));
      res.push(String.fromCharCode(96 + code));
      i += 3;
    } else {
      const code = Number(s[i]);
      res.push(String.fromCharCode(96 + code));
      i++;
    }
  }
  return res.join('');
};
