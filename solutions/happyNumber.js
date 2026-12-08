var isHappy = function(n) {
  const nextNum = (x) => {
    let s = 0;
    while (x > 0) {
      const d = x % 10;
      s += d * d;
      x = Math.floor(x / 10);
    }
    return s;
  };
  let slow = n;
  let fast = nextNum(n);
  while (fast !== 1 && slow !== fast) {
    slow = nextNum(slow);
    fast = nextNum(nextNum(fast));
  }
  return fast === 1;
};
