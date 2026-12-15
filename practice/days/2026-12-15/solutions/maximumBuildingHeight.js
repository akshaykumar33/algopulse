var maxBuilding = function(n, restrictions) {
  const arr = [[1, 0]];
  for (let i = 0; i < restrictions.length; i++) {
    arr.push([restrictions[i][0], restrictions[i][1]]);
  }
  arr.sort((a, b) => a[0] - b[0]);

  if (arr[arr.length - 1][0] < n) {
    arr.push([n, n - 1]);
  }

  for (let i = 1; i < arr.length; i++) {
    const limit = arr[i - 1][1] + (arr[i][0] - arr[i - 1][0]);
    if (limit < arr[i][1]) arr[i][1] = limit;
  }

  for (let i = arr.length - 2; i >= 0; i--) {
    const limit = arr[i + 1][1] + (arr[i + 1][0] - arr[i][0]);
    if (limit < arr[i][1]) arr[i][1] = limit;
  }

  let ans = 0;
  for (let i = 0; i + 1 < arr.length; i++) {
    const x1 = arr[i][0];
    const h1 = arr[i][1];
    const x2 = arr[i + 1][0];
    const h2 = arr[i + 1][1];
    const peak = Math.floor((h1 + h2 + x2 - x1) / 2);
    if (peak > ans) ans = peak;
  }

  return ans;
};
