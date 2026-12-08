var minEnd = function(n, x) {
  let rem = BigInt(n - 1);
  let res = BigInt(x);
  let bit = 1n;
  while (rem > 0n) {
    if ((res & bit) === 0n) {
      if ((rem & 1n) !== 0n) res |= bit;
      rem >>= 1n;
    }
    bit <<= 1n;
  }
  return Number(res);
};
