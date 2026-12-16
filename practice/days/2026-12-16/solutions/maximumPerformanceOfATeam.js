var maxPerformance = function(n, speed, efficiency, k) {
  const eng = new Array(n);
  for (let i = 0; i < n; i++) eng[i] = [efficiency[i], speed[i]];
  eng.sort((a, b) => b[0] - a[0]);
  const heap = [];
  const push = (v) => {
    heap.push(v);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] <= heap[i]) break;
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
        let l = 2 * i + 1, r = 2 * i + 2, mn = i;
        if (l < len && heap[l] < heap[mn]) mn = l;
        if (r < len && heap[r] < heap[mn]) mn = r;
        if (mn === i) break;
        const t = heap[i]; heap[i] = heap[mn]; heap[mn] = t;
        i = mn;
      }
    }
    return top;
  };
  let sum = 0n;
  let best = 0n;
  for (let i = 0; i < n; i++) {
    const [e, s] = eng[i];
    push(s);
    sum += BigInt(s);
    if (heap.length > k) sum -= BigInt(pop());
    const perf = sum * BigInt(e);
    if (perf > best) best = perf;
  }
  return Number(best % 1000000007n);
};
