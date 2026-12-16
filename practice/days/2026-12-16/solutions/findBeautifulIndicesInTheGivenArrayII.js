var beautifulIndices = function(s, a, b, k) {
  const findAll = (pat) => {
    const m = pat.length;
    const pi = new Int32Array(m);
    for (let i = 1; i < m; i++) {
      let j = pi[i - 1];
      while (j > 0 && pat[i] !== pat[j]) j = pi[j - 1];
      if (pat[i] === pat[j]) j++;
      pi[i] = j;
    }
    const res = [];
    let j = 0;
    for (let i = 0; i < s.length; i++) {
      while (j > 0 && s[i] !== pat[j]) j = pi[j - 1];
      if (s[i] === pat[j]) j++;
      if (j === m) {
        res.push(i - m + 1);
        j = pi[j - 1];
      }
    }
    return res;
  };
  const pa = findAll(a);
  const pb = findAll(b);
  const ans = [];
  let bi = 0;
  for (let i = 0; i < pa.length; i++) {
    const idx = pa[i];
    while (bi < pb.length && pb[bi] < idx - k) bi++;
    if (bi < pb.length && pb[bi] <= idx + k) ans.push(idx);
  }
  return ans;
};
