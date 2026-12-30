var findTheDistanceValue = function(arr1, arr2, d) {
  let ans = 0;
  for (let i = 0; i < arr1.length; i++) {
    let ok = true;
    const x = arr1[i];
    for (let j = 0; j < arr2.length; j++) {
      if (Math.abs(x - arr2[j]) <= d) {
        ok = false;
        break;
      }
    }
    if (ok) ans++;
  }
  return ans;
};
