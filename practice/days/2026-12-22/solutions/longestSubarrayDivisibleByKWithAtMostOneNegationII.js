var longestSubarray = function(nums, k) {
  const n = nums.length;
  const INF = n + 1;
  const first = new Int32Array(k).fill(INF);
  const minStart = new Int32Array(k).fill(INF);
  const ptr = new Int32Array(k);
  const seenU = [];
  let pref = 0;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    if (first[pref] === INF) {
      first[pref] = i;
      seenU.push(pref);
    }
    const x = nums[i];
    const d = ((2 * x) % k + k) % k;
    let p = ptr[d];
    const lenU = seenU.length;
    while (p < lenU) {
      const u = seenU[p++];
      const s = u + d < k ? u + d : u + d - k;
      if (first[u] < minStart[s]) minStart[s] = first[u];
    }
    ptr[d] = p;
    pref = ((pref + x) % k + k) % k;
    if (first[pref] < INF) {
      const len = i + 1 - first[pref];
      if (len > ans) ans = len;
    }
    if (minStart[pref] < INF) {
      const len = i + 1 - minStart[pref];
      if (len > ans) ans = len;
    }
  }
  return ans;
};
