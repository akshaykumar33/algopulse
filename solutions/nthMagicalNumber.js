var nthMagicalNumber = function(n, a, b) {
    const MOD = 1000000007;
    const gcd = (x, y) => {
        while (y !== 0) {
            const t = x % y;
            x = y;
            y = t;
        }
        return x;
    };
    const lcm = (a / gcd(a, b)) * b;
    let lo = 1;
    let hi = n * Math.min(a, b);
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        const cnt = Math.floor(mid / a) + Math.floor(mid / b) - Math.floor(mid / lcm);
        if (cnt >= n) hi = mid;
        else lo = mid + 1;
    }
    return lo % MOD;
};
