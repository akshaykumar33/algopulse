var findProductsOfElements = function(queries) {
    function countOnes(x) {
        if (x <= 0n) return 0n;
        let res = 0n;
        for (let b = 0n; (1n << b) <= x; b++) {
            const cycle = 1n << (b + 1n);
            const full = (x + 1n) / cycle;
            const rem = (x + 1n) % cycle;
            res += full * (1n << b) + (rem > (1n << b) ? rem - (1n << b) : 0n);
        }
        return res;
    }
    function sumExp(x) {
        if (x <= 0n) return 0n;
        let res = 0n;
        for (let b = 0n; (1n << b) <= x; b++) {
            const cycle = 1n << (b + 1n);
            const full = (x + 1n) / cycle;
            const rem = (x + 1n) % cycle;
            const cnt = full * (1n << b) + (rem > (1n << b) ? rem - (1n << b) : 0n);
            res += cnt * b;
        }
        return res;
    }
    function prefixExp(pos) {
        if (pos <= 0n) return 0n;
        let lo = 1n, hi = 1n;
        while (countOnes(hi) < pos) hi <<= 1n;
        while (lo < hi) {
            const mid = (lo + hi) >> 1n;
            if (countOnes(mid) >= pos) hi = mid;
            else lo = mid + 1n;
        }
        let res = sumExp(lo - 1n);
        let rem = pos - countOnes(lo - 1n);
        for (let b = 0n; rem > 0n; b++) {
            if ((lo >> b) & 1n) {
                res += b;
                rem--;
            }
        }
        return res;
    }
    function modPow(a, b, mod) {
        if (mod === 1n) return 0n;
        let res = 1n;
        a %= mod;
        while (b > 0n) {
            if (b & 1n) res = (res * a) % mod;
            a = (a * a) % mod;
            b >>= 1n;
        }
        return res;
    }
    return queries.map(([from, to, mod]) => {
        const exp = prefixExp(BigInt(to) + 1n) - prefixExp(BigInt(from));
        return Number(modPow(2n, exp, BigInt(mod)));
    });
};
