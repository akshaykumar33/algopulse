var maximizeXor = function(nums, queries) {
  nums.sort((a, b) => a - b);
  const q = queries.map((qr, i) => [qr[0], qr[1], i]).sort((a, b) => a[1] - b[1]);
  const maxNodes = nums.length * 31 + 5;
  const ch = new Int32Array(maxNodes * 2).fill(-1);
  let nodes = 1;
  const insert = (x) => {
    let u = 0;
    for (let b = 29; b >= 0; b--) {
      const bit = (x >> b) & 1;
      const idx = u * 2 + bit;
      if (ch[idx] === -1) ch[idx] = nodes++;
      u = ch[idx];
    }
  };
  const query = (x) => {
    let u = 0, res = 0;
    for (let b = 29; b >= 0; b--) {
      const bit = (x >> b) & 1;
      const want = bit ^ 1;
      if (ch[u * 2 + want] !== -1) {
        res |= (1 << b);
        u = ch[u * 2 + want];
      } else {
        u = ch[u * 2 + bit];
      }
    }
    return res;
  };
  const ans = new Array(queries.length);
  let ni = 0;
  for (let i = 0; i < q.length; i++) {
    const [x, m, idx] = q[i];
    while (ni < nums.length && nums[ni] <= m) insert(nums[ni++]);
    ans[idx] = ni === 0 ? -1 : query(x);
  }
  return ans;
};
