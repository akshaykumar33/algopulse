var kthDigit = function(k) {
    let rem = BigInt(k);
    if (rem <= 9n) return Number(rem);
    rem -= 9n;
    let d = 2n;
    let pow10 = 10n;
    while (true) {
        const total = 9n * pow10 * d;
        if (rem > total) {
            rem -= total;
            pow10 *= 10n;
            d += 1n;
        } else {
            const pos = rem - 1n;
            const blockLen = 10n * d;
            const blockOffset = pos / blockLen;
            const b = pow10 / 10n + blockOffset;
            const inBlock = pos % blockLen;
            const numIdx = inBlock / d;
            const digitIdx = Number(inBlock % d);
            const num = (b % 2n === 0n) ? (b * 10n + numIdx) : (b * 10n + 9n - numIdx);
            return Number(num.toString()[digitIdx]);
        }
    }
};
