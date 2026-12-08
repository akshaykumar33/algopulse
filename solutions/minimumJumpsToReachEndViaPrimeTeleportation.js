var minJumps = function(nums) {
  const n = nums.length;
  if (n <= 1) return 0;
  let mx = 0;
  for (let i = 0; i < n; i++) if (nums[i] > mx) mx = nums[i];
  const spf = new Int32Array(mx + 1);
  for (let i = 2; i <= mx; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      if (i * i <= mx) {
        for (let j = i * i; j <= mx; j += i) {
          if (spf[j] === 0) spf[j] = i;
        }
      }
    }
  }
  const pMap = new Map();
  for (let i = 0; i < n; i++) {
    let v = nums[i];
    while (v > 1) {
      const p = spf[v];
      let arr = pMap.get(p);
      if (!arr) {
        arr = [];
        pMap.set(p, arr);
      }
      arr.push(i);
      while (v % p === 0) v = (v / p) | 0;
    }
  }
  const dist = new Int32Array(n).fill(-1);
  const q = new Int32Array(n);
  let head = 0;
  let tail = 0;
  dist[0] = 0;
  q[tail++] = 0;
  while (head < tail) {
    const u = q[head++];
    if (u === n - 1) return dist[u];
    const d = dist[u] + 1;
    if (u - 1 >= 0 && dist[u - 1] === -1) {
      dist[u - 1] = d;
      q[tail++] = u - 1;
    }
    if (u + 1 < n && dist[u + 1] === -1) {
      dist[u + 1] = d;
      if (u + 1 === n - 1) return d;
      q[tail++] = u + 1;
    }
    const val = nums[u];
    if (val >= 2 && spf[val] === val) {
      const list = pMap.get(val);
      if (list) {
        pMap.delete(val);
        for (let i = 0; i < list.length; i++) {
          const v = list[i];
          if (dist[v] === -1) {
            dist[v] = d;
            if (v === n - 1) return d;
            q[tail++] = v;
          }
        }
      }
    }
  }
  return dist[n - 1];
};
