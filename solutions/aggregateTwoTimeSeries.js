var aggregateTimeSeries = function(series1, series2) {
  const n = series1.length;
  const m = series2.length;
  let i = 0;
  let j = 0;
  const res = [];
  while (i < n || j < m) {
    let t;
    if (i < n && j < m) t = series1[i][0] < series2[j][0] ? series1[i][0] : series2[j][0];
    else if (i < n) t = series1[i][0];
    else t = series2[j][0];
    let v1 = 0;
    if (i < n) {
      v1 = series1[i][1];
      if (series1[i][0] === t) i++;
    }
    let v2 = 0;
    if (j < m) {
      v2 = series2[j][1];
      if (series2[j][0] === t) j++;
    }
    res.push([t, v1 + v2]);
  }
  return res;
};
