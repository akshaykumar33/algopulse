var kthSmallest = function(mat, k) {
  const mergeK = (a, b, limit) => {
    const hSum = [];
    const hI = [];
    const hJ = [];

    const swap = (p, q) => {
      let t = hSum[p]; hSum[p] = hSum[q]; hSum[q] = t;
      t = hI[p]; hI[p] = hI[q]; hI[q] = t;
      t = hJ[p]; hJ[p] = hJ[q]; hJ[q] = t;
    };

    const push = (s, i, j) => {
      let idx = hSum.length;
      hSum.push(s);
      hI.push(i);
      hJ.push(j);
      while (idx > 0) {
        const par = (idx - 1) >> 1;
        if (hSum[idx] < hSum[par]) {
          swap(idx, par);
          idx = par;
        } else break;
      }
    };

    const pop = () => {
      const s = hSum[0];
      const i = hI[0];
      const j = hJ[0];
      const last = hSum.length - 1;
      const ls = hSum.pop();
      const li = hI.pop();
      const lj = hJ.pop();
      if (last > 0) {
        hSum[0] = ls;
        hI[0] = li;
        hJ[0] = lj;
        let idx = 0;
        const len = hSum.length;
        while ((idx << 1) + 1 < len) {
          let best = idx;
          const l = (idx << 1) + 1;
          const r = l + 1;
          if (hSum[l] < hSum[best]) best = l;
          if (r < len && hSum[r] < hSum[best]) best = r;
          if (best !== idx) {
            swap(idx, best);
            idx = best;
          } else break;
        }
      }
      return [s, i, j];
    };

    const lim = Math.min(a.length, limit);
    for (let i = 0; i < lim; i++) {
      push(a[i] + b[0], i, 0);
    }

    const res = [];
    while (hSum.length > 0 && res.length < limit) {
      const [s, i, j] = pop();
      res.push(s);
      if (j + 1 < b.length) {
        push(a[i] + b[j + 1], i, j + 1);
      }
    }
    return res;
  };

  let cur = mat[0].slice(0, k);
  for (let r = 1; r < mat.length; r++) {
    cur = mergeK(cur, mat[r], k);
  }
  return cur[k - 1];
};
