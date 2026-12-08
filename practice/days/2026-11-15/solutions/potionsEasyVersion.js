const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (input.length === 1 && input[0] === '') return;
  let ptr = 0;
  const n = parseInt(input[ptr++], 10);
  const heap = [];
  const push = (v) => {
    let i = heap.length;
    heap.push(v);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] <= heap[i]) break;
      const tmp = heap[p];
      heap[p] = heap[i];
      heap[i] = tmp;
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      const m = heap.length;
      while (true) {
        let best = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < m && heap[l] < heap[best]) best = l;
        if (r < m && heap[r] < heap[best]) best = r;
        if (best === i) break;
        const tmp = heap[i];
        heap[i] = heap[best];
        heap[best] = tmp;
        i = best;
      }
    }
    return top;
  };

  let sum = 0;
  let cnt = 0;
  for (let i = 0; i < n; i++) {
    const x = parseInt(input[ptr++], 10);
    sum += x;
    cnt++;
    if (x < 0) push(x);
    while (sum < 0) {
      sum -= pop();
      cnt--;
    }
  }
  console.log(cnt);
}

solve();
