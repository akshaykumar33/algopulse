var separateSquares = function(squares) {
  let total = 0;
  let lo = 0;
  let hi = 2e9;
  for (let i = 0; i < squares.length; i++) {
    const l = squares[i][2];
    total += l * l;
  }
  const half = total / 2;
  for (let iter = 0; iter < 65; iter++) {
    const mid = (lo + hi) * 0.5;
    let below = 0;
    for (let i = 0; i < squares.length; i++) {
      const y = squares[i][1];
      const l = squares[i][2];
      if (y < mid) {
        const h = mid - y < l ? mid - y : l;
        below += h * l;
      }
    }
    if (below >= half) hi = mid;
    else lo = mid;
  }
  return hi;
};
