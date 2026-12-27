var shortestCompletingWord = function(licensePlate, words) {
  const req = new Int32Array(26);
  for (let i = 0; i < licensePlate.length; i++) {
    const c = licensePlate.charCodeAt(i);
    if (c >= 65 && c <= 90) req[c - 65]++;
    else if (c >= 97 && c <= 122) req[c - 97]++;
  }

  let ans = '';
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (ans !== '' && w.length >= ans.length) continue;
    const cnt = new Int32Array(26);
    for (let j = 0; j < w.length; j++) {
      cnt[w.charCodeAt(j) - 97]++;
    }
    let ok = true;
    for (let j = 0; j < 26; j++) {
      if (cnt[j] < req[j]) {
        ok = false;
        break;
      }
    }
    if (ok) ans = w;
  }
  return ans;
};
