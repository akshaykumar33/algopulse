var sumOfPrimesInRange = function(n) {
    let x = n;
    let r = 0;
    while (x > 0) {
        r = r * 10 + (x % 10);
        x = Math.floor(x / 10);
    }
    const lo = n < r ? n : r;
    const hi = n > r ? n : r;
    if (hi < 2) return 0;
    const isPrime = new Uint8Array(hi + 1);
    isPrime.fill(1);
    isPrime[0] = 0;
    isPrime[1] = 0;
    for (let i = 2; i * i <= hi; i++) {
        if (isPrime[i]) {
            for (let j = i * i; j <= hi; j += i) {
                isPrime[j] = 0;
            }
        }
    }
    let ans = 0;
    for (let i = lo; i <= hi; i++) {
        if (isPrime[i]) ans += i;
    }
    return ans;
};
