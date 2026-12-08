var minimumTime = function(d, r) {
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const r1 = r[0];
  const r2 = r[1];
  const d1 = d[0];
  const d2 = d[1];
  const lcm = (r1 / gcd(r1, r2)) * r2;
  let lo = d1 + d2;
  let hi = 4 * (d1 + d2) + 10;
  let ans = hi;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const u1 = mid - Math.floor(mid / r1);
    const u2 = mid - Math.floor(mid / r2);
    const uBoth = mid - Math.floor(mid / lcm);
    if (u1 >= d1 && u2 >= d2 && uBoth >= d1 + d2) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  return ans;
};
