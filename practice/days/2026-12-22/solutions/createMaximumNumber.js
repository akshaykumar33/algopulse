var maxNumber = function(nums1, nums2, k) {
  const maxSub = (arr, t) => {
    const st = [];
    let drop = arr.length - t;
    for (let i = 0; i < arr.length; i++) {
      const x = arr[i];
      while (st.length > 0 && drop > 0 && st[st.length - 1] < x) {
        st.pop();
        drop--;
      }
      st.push(x);
    }
    st.length = t;
    return st;
  };
  const greater = (a, i, b, j) => {
    while (i < a.length && j < b.length && a[i] === b[j]) {
      i++;
      j++;
    }
    if (j === b.length) return true;
    if (i === a.length) return false;
    return a[i] > b[j];
  };
  const merge = (a, b) => {
    const res = new Array(a.length + b.length);
    let i = 0;
    let j = 0;
    let p = 0;
    while (i < a.length || j < b.length) {
      if (greater(a, i, b, j)) res[p++] = a[i++];
      else res[p++] = b[j++];
    }
    return res;
  };
  const m = nums1.length;
  const n = nums2.length;
  const start = Math.max(0, k - n);
  const end = Math.min(k, m);
  let best = null;
  for (let i = start; i <= end; i++) {
    const cand = merge(maxSub(nums1, i), maxSub(nums2, k - i));
    if (best === null || greater(cand, 0, best, 0)) best = cand;
  }
  return best;
};
