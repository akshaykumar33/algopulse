'use strict';
function solve() {
  const q = [[0, 0, 0, 0]];
  let head = 0;
  const out = [];
  const digits = [3, 5, 8];
  while (out.length < 50000 && head < q.length) {
    const [val, c3, c5, c8] = q[head++];
    if (val > 0 && c8 >= c5 && c5 >= c3) {
      out.push(val);
      if (out.length === 50000) break;
    }
    for (const d of digits) {
      q.push([
        val * 10 + d,
        c3 + (d === 3 ? 1 : 0),
        c5 + (d === 5 ? 1 : 0),
        c8 + (d === 8 ? 1 : 0)
      ]);
    }
  }
  console.log(out.join('\n'));
}
solve();

