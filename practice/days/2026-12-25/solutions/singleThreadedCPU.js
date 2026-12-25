var getOrder = function(tasks) {
  const n = tasks.length;
  const order = new Array(n);
  for (let i = 0; i < n; i++) {
    order[i] = [tasks[i][0], tasks[i][1], i];
  }
  order.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[2] - b[2]));

  const heap = [];
  const less = (a, b) => (a[0] !== b[0] ? a[0] < b[0] : a[1] < b[1]);
  const push = (val) => {
    heap.push(val);
    let idx = heap.length - 1;
    while (idx > 0) {
      const p = (idx - 1) >> 1;
      if (less(heap[idx], heap[p])) {
        const tmp = heap[idx];
        heap[idx] = heap[p];
        heap[p] = tmp;
        idx = p;
      } else {
        break;
      }
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let idx = 0;
      const len = heap.length;
      while ((idx << 1) + 1 < len) {
        let l = (idx << 1) + 1;
        let r = l + 1;
        let best = idx;
        if (less(heap[l], heap[best])) best = l;
        if (r < len && less(heap[r], heap[best])) best = r;
        if (best !== idx) {
          const tmp = heap[idx];
          heap[idx] = heap[best];
          heap[best] = tmp;
          idx = best;
        } else {
          break;
        }
      }
    }
    return top;
  };

  const ans = [];
  let time = 0;
  let i = 0;
  while (i < n || heap.length > 0) {
    if (heap.length === 0 && time < order[i][0]) {
      time = order[i][0];
    }
    while (i < n && order[i][0] <= time) {
      push([order[i][1], order[i][2]]);
      i++;
    }
    const [dur, idx] = pop();
    ans.push(idx);
    time += dur;
  }
  return ans;
};

module.exports = getOrder;
