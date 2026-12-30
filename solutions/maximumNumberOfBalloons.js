var maxNumberOfBalloons = function(text) {
  const cnt = new Int32Array(26);
  for (let i = 0; i < text.length; i++) {
    cnt[text.charCodeAt(i) - 97]++;
  }
  return Math.min(cnt[1], cnt[0], cnt[11] >> 1, cnt[14] >> 1, cnt[13]);
};
