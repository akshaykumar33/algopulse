var smallestPalindrome = function(s) {
  const cnt = new Int32Array(26);
  for (let i = 0; i < s.length; i++) cnt[s.charCodeAt(i) - 97]++;
  let left = '';
  let mid = '';
  for (let c = 0; c < 26; c++) {
    const ch = String.fromCharCode(97 + c);
    if ((cnt[c] & 1) === 1) mid = ch;
    const h = cnt[c] >> 1;
    if (h > 0) left += ch.repeat(h);
  }
  return left + mid + left.split('').reverse().join('');
};
