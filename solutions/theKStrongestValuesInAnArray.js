var getStrongest = function(arr, k) {
  arr.sort((a, b) => a - b);
  const n = arr.length;
  const m = arr[(n - 1) >> 1];
  let l = 0;
  let r = n - 1;
  const ans = new Array(k);
  for (let i = 0; i < k; i++) {
    if (m - arr[l] > arr[r] - m) ans[i] = arr[l++];
    else ans[i] = arr[r--];
  }
  return ans;
};
