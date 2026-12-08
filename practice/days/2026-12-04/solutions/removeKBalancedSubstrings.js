var removeSubstring = function(s, k) {
  const chs = [];
  const cnts = [];
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (chs.length > 0 && chs[chs.length - 1] === c) {
      cnts[cnts.length - 1]++;
    } else {
      chs.push(c);
      cnts.push(1);
    }
    if (c === ')' && cnts[cnts.length - 1] === k && chs.length >= 2 && chs[chs.length - 2] === '(' && cnts[cnts.length - 2] >= k) {
      chs.pop();
      cnts.pop();
      cnts[cnts.length - 1] -= k;
      if (cnts[cnts.length - 1] === 0) {
        chs.pop();
        cnts.pop();
      }
    }
  }
  let res = '';
  for (let i = 0; i < chs.length; i++) res += chs[i].repeat(cnts[i]);
  return res;
};
