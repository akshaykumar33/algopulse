var dayOfYear = function(date) {
  const y = parseInt(date.slice(0, 4), 10);
  const m = parseInt(date.slice(5, 7), 10);
  const d = parseInt(date.slice(8, 10), 10);
  const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if ((y % 4 === 0 && y % 100 !== 0) || y % 400 === 0) days[1] = 29;
  let ans = d;
  for (let i = 0; i < m - 1; i++) ans += days[i];
  return ans;
};
