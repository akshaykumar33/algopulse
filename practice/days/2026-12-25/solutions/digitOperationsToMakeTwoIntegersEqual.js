var minOperations = function(n, m) {
  const MAX = 10000;
  const isPrime = new Uint8Array(MAX);
  isPrime.fill(1);
  isPrime[0] = 0;
  isPrime[1] = 0;
  for (let i = 2; i * i < MAX; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j < MAX; j += i) {
        isPrime[j] = 0;
      }
    }
  }

  if (isPrime[n] || isPrime[m]) return -1;
  if (n === m) return n;

  const digits = String(n).length;
  const pow10 = [1, 10, 100, 1000, 10000];
  const minVal = digits === 1 ? 0 : pow10[digits - 1];

  const dist = new Int32Array(MAX);
  dist.fill(1e9);
  dist[n] = n;

  const heap = [[n, n]];
  const push = (val) => {
    heap.push(val);
    let idx = heap.length - 1;
    while (idx > 0) {
      const p = (idx - 1) >> 1;
      if (heap[idx][0] < heap[p][0]) {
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
        if (heap[l][0] < heap[best][0]) best = l;
        if (r < len && heap[r][0] < heap[best][0]) best = r;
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

  while (heap.length > 0) {
    const [d, u] = pop();
    if (d !== dist[u]) continue;
    if (u === m) return d;

    for (let i = 0; i < digits; i++) {
      const p = pow10[i];
      const dig = Math.floor(u / p) % 10;
      if (dig < 9) {
        const v = u + p;
        if (!isPrime[v] && d + v < dist[v]) {
          dist[v] = d + v;
          push([dist[v], v]);
        }
      }
      if (dig > 0) {
        const v = u - p;
        if (v >= minVal && !isPrime[v] && d + v < dist[v]) {
          dist[v] = d + v;
          push([dist[v], v]);
        }
      }
    }
  }

  return -1;
};

module.exports = minOperations;
