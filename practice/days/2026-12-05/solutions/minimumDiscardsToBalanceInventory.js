var minArrivalsToDiscard = function(arrivals, w, m) {
  const n = arrivals.length;
  const kept = new Uint8Array(n);
  const freq = new Int32Array(100001);
  let ans = 0;
  for (let i = 0; i < n; i++) {
    if (i >= w && kept[i - w]) freq[arrivals[i - w]]--;
    const t = arrivals[i];
    if (freq[t] < m) {
      freq[t]++;
      kept[i] = 1;
    } else {
      ans++;
    }
  }
  return ans;
};
