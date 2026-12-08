var printVertically = function(s) {
  const words = s.split(' ');
  let maxLen = 0;
  for (let i = 0; i < words.length; i++) {
    if (words[i].length > maxLen) maxLen = words[i].length;
  }
  const ans = [];
  for (let col = 0; col < maxLen; col++) {
    let cur = '';
    for (let i = 0; i < words.length; i++) {
      cur += col < words[i].length ? words[i][col] : ' ';
    }
    ans.push(cur.replace(/\s+$/, ''));
  }
  return ans;
};
