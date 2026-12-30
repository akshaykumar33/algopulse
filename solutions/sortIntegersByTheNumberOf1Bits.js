var sortByBits = function(arr) {
  const countBits = (x) => {
    let cnt = 0;
    while (x > 0) {
      x &= x - 1;
      cnt++;
    }
    return cnt;
  };
  return arr.slice().sort((a, b) => {
    const ba = countBits(a);
    const bb = countBits(b);
    return ba !== bb ? ba - bb : a - b;
  });
};
