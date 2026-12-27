var numberOfLines = function(widths, s) {
  let lines = 1;
  let cur = 0;
  for (let i = 0; i < s.length; i++) {
    const w = widths[s.charCodeAt(i) - 97];
    if (cur + w > 100) {
      lines++;
      cur = w;
    } else {
      cur += w;
    }
  }
  return [lines, cur];
};
