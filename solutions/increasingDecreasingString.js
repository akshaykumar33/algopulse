var sortString = function(s) {
  const freq = new Int32Array(26);
  for (let i = 0; i < s.length; i++) {
    freq[s.charCodeAt(i) - 97]++;
  }
  const res = [];
  const total = s.length;
  while (res.length < total) {
    for (let i = 0; i < 26; i++) {
      if (freq[i] > 0) {
        res.push(String.fromCharCode(97 + i));
        freq[i]--;
      }
    }
    for (let i = 25; i >= 0; i--) {
      if (freq[i] > 0) {
        res.push(String.fromCharCode(97 + i));
        freq[i]--;
      }
    }
  }
  return res.join('');
};
