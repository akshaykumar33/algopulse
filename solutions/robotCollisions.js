var survivedRobotsHealths = function(positions, healths, directions) {
  const n = positions.length;
  const order = new Int32Array(n);
  for (let i = 0; i < n; i++) order[i] = i;
  order.sort((a, b) => positions[a] - positions[b]);

  const h = healths.slice();
  const st = [];

  for (let k = 0; k < n; k++) {
    const idx = order[k];
    if (directions[idx] === 'R') {
      st.push(idx);
    } else {
      while (st.length > 0 && h[idx] > 0) {
        const top = st[st.length - 1];
        if (h[top] < h[idx]) {
          h[top] = 0;
          st.pop();
          h[idx]--;
        } else if (h[top] > h[idx]) {
          h[idx] = 0;
          h[top]--;
        } else {
          h[top] = 0;
          st.pop();
          h[idx] = 0;
        }
      }
    }
  }

  const res = [];
  for (let i = 0; i < n; i++) {
    if (h[i] > 0) res.push(h[i]);
  }
  return res;
};
