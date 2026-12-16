var findMaximizedCapital = function(k, w, profits, capital) {
  const n = profits.length;
  const proj = new Array(n);
  for (let i = 0; i < n; i++) proj[i] = [capital[i], profits[i]];
  proj.sort((a, b) => a[0] - b[0]);
  const heap = [];
  const push = (v) => {
    heap.push(v);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] >= heap[i]) break;
      const t = heap[p]; heap[p] = heap[i]; heap[i] = t;
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      const len = heap.length;
      while (true) {
        let l = 2 * i + 1, r = 2 * i + 2, mx = i;
        if (l < len && heap[l] > heap[mx]) mx = l;
        if (r < len && heap[r] > heap[mx]) mx = r;
        if (mx === i) break;
        const t = heap[i]; heap[i] = heap[mx]; heap[mx] = t;
        i = mx;
      }
    }
    return top;
  };
  let idx = 0;
  for (let step = 0; step < k; step++) {
    while (idx < n && proj[idx][0] <= w) {
      push(proj[idx][1]);
      idx++;
    }
    if (heap.length === 0) break;
    w += pop();
  }
  return w;
};
