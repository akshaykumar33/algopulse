var countCharacters = function(words, chars) {
  const base = new Int32Array(26);
  for (let i = 0; i < chars.length; i++) base[chars.charCodeAt(i) - 97]++;
  const need = new Int32Array(26);
  let ans = 0;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    need.fill(0);
    let ok = true;
    for (let j = 0; j < w.length; j++) {
      const c = w.charCodeAt(j) - 97;
      need[c]++;
      if (need[c] > base[c]) {
        ok = false;
        break;
      }
    }
    if (ok) ans += w.length;
  }
  return ans;
};
