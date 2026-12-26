var medianSlidingWindow = function(nums, k) {
  function makeHeap(cmp) {
    const a = [];
    return {
      size: () => a.length,
      peek: () => a[0],
      push(v) {
        a.push(v);
        let i = a.length - 1;
        while (i > 0) {
          const p = (i - 1) >> 1;
          if (cmp(a[i], a[p]) < 0) {
            const t = a[i];
            a[i] = a[p];
            a[p] = t;
            i = p;
          } else break;
        }
      },
      pop() {
        const top = a[0];
        const last = a.pop();
        if (a.length > 0) {
          a[0] = last;
          let i = 0;
          const n = a.length;
          while ((i << 1) + 1 < n) {
            const l = (i << 1) + 1;
            const r = l + 1;
            let best = i;
            if (cmp(a[l], a[best]) < 0) best = l;
            if (r < n && cmp(a[r], a[best]) < 0) best = r;
            if (best !== i) {
              const t = a[i];
              a[i] = a[best];
              a[best] = t;
              i = best;
            } else break;
          }
        }
        return top;
      }
    };
  }

  const sm = makeHeap((x, y) => y - x);
  const lg = makeHeap((x, y) => x - y);
  const del = new Map();
  let smSz = 0;
  let lgSz = 0;

  function prune(h) {
    while (h.size() > 0) {
      const top = h.peek();
      const c = del.get(top) || 0;
      if (c > 0) {
        if (c === 1) del.delete(top);
        else del.set(top, c - 1);
        h.pop();
      } else break;
    }
  }

  function balance() {
    if (smSz > lgSz + 1) {
      lg.push(sm.pop());
      smSz--;
      lgSz++;
      prune(sm);
    } else if (smSz < lgSz) {
      sm.push(lg.pop());
      smSz++;
      lgSz--;
      prune(lg);
    }
  }

  function add(v) {
    prune(sm);
    if (smSz === 0 || v <= sm.peek()) {
      sm.push(v);
      smSz++;
    } else {
      lg.push(v);
      lgSz++;
    }
    balance();
  }

  function remove(v) {
    prune(sm);
    if (smSz > 0 && v <= sm.peek()) {
      smSz--;
    } else {
      lgSz--;
    }
    del.set(v, (del.get(v) || 0) + 1);
    prune(sm);
    prune(lg);
    balance();
  }

  function med() {
    prune(sm);
    prune(lg);
    return (k & 1) ? sm.peek() : sm.peek() / 2 + lg.peek() / 2;
  }

  for (let i = 0; i < k; i++) add(nums[i]);
  const res = [med()];
  for (let i = k; i < nums.length; i++) {
    add(nums[i]);
    remove(nums[i - k]);
    res.push(med());
  }
  return res;
};
