var dayOfTheWeek = function(day, month, year) {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const idx = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return days[idx];
};
