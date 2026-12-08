var findClosestElements = function(arr, k, x) {
  let l = 0;
  let r = arr.length - k;
  while (l < r) {
    const m = (l + r) >> 1;
    if (x - arr[m] > arr[m + k] - x) l = m + 1;
    else r = m;
  }
  return arr.slice(l, l + k);
};
