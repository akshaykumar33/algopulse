var findLengthOfShortestSubarray = function(arr) {
  const n = arr.length;
  let l = 0;
  while (l + 1 < n && arr[l] <= arr[l + 1]) l++;
  if (l === n - 1) return 0;
  let r = n - 1;
  while (r > 0 && arr[r - 1] <= arr[r]) r--;
  let ans = Math.min(n - 1 - l, r);
  let i = 0;
  let j = r;
  while (i <= l && j < n) {
    if (arr[i] <= arr[j]) {
      if (j - i - 1 < ans) ans = j - i - 1;
      i++;
    } else {
      j++;
    }
  }
  return ans;
};
