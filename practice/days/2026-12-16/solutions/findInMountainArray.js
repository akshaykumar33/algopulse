var findInMountainArray = function(target, mountainArr) {
  const n = mountainArr.length();
  let lo = 0, hi = n - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (mountainArr.get(mid) < mountainArr.get(mid + 1)) lo = mid + 1;
    else hi = mid;
  }
  const peak = lo;
  lo = 0; hi = peak;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const v = mountainArr.get(mid);
    if (v === target) return mid;
    if (v < target) lo = mid + 1;
    else hi = mid - 1;
  }
  lo = peak + 1; hi = n - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const v = mountainArr.get(mid);
    if (v === target) return mid;
    if (v > target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
};
