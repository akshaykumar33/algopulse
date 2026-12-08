var numsSameConsecDiff = function(n, k) {
  let cur = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  for (let len = 2; len <= n; len++) {
    const nxt = [];
    for (let i = 0; i < cur.length; i++) {
      const num = cur[i];
      const d = num % 10;
      if (d + k <= 9) nxt.push(num * 10 + d + k);
      if (k !== 0 && d - k >= 0) nxt.push(num * 10 + d - k);
    }
    cur = nxt;
  }
  return cur;
};
