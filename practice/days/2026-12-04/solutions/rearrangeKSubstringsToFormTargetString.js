var isPossibleToRearrange = function(s, t, k) {
  const n = s.length;
  const len = n / k;
  const map = new Map();
  for (let i = 0; i < n; i += len) {
    const sub = s.slice(i, i + len);
    map.set(sub, (map.get(sub) || 0) + 1);
  }
  for (let i = 0; i < n; i += len) {
    const sub = t.slice(i, i + len);
    const c = map.get(sub) || 0;
    if (c === 0) return false;
    map.set(sub, c - 1);
  }
  return true;
};
