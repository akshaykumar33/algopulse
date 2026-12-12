var countDigitOne = function(n) {
    let ans = 0;
    let p = 1;
    while (p <= n) {
        const high = Math.floor(n / (p * 10));
        const cur = Math.floor(n / p) % 10;
        const low = n % p;
        if (cur === 0) ans += high * p;
        else if (cur === 1) ans += high * p + low + 1;
        else ans += (high + 1) * p;
        p *= 10;
    }
    return ans;
};
