var abbreviateProduct = function(left, right) {
    let c2 = 0;
    let c5 = 0;
    for (let i = left; i <= right; i++) {
        let x = i;
        while ((x & 1) === 0) {
            c2++;
            x >>= 1;
        }
        while (x % 5 === 0) {
            c5++;
            x = (x / 5) | 0;
        }
    }
    const zeros = c2 < c5 ? c2 : c5;
    let rem2 = zeros;
    let rem5 = zeros;
    let suf = 1;
    let exact = 1n;
    let overflow = false;
    let pre = 1n;
    const PRE_LIMIT = 1000000000000000000000000000000n;
    const EXACT_LIMIT = 10000000000n;
    for (let i = left; i <= right; i++) {
        let x = i;
        while (rem2 > 0 && (x & 1) === 0) {
            rem2--;
            x >>= 1;
        }
        while (rem5 > 0 && x % 5 === 0) {
            rem5--;
            x = (x / 5) | 0;
        }
        suf = (suf * x) % 100000;
        if (!overflow) {
            exact *= BigInt(x);
            if (exact >= EXACT_LIMIT) overflow = true;
        }
        pre *= BigInt(x);
        while (pre >= PRE_LIMIT) {
            pre /= 10n;
        }
    }
    if (!overflow) {
        return exact.toString() + 'e' + zeros;
    }
    const preStr = pre.toString().slice(0, 5);
    const sufStr = String(suf).padStart(5, '0');
    return preStr + '...' + sufStr + 'e' + zeros;
};
