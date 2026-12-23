var makeTheIntegerZero = function(num1, num2) {
    const n1 = BigInt(num1);
    const n2 = BigInt(num2);
    for (let k = 1; k <= 60; k++) {
        const bk = BigInt(k);
        const rem = n1 - bk * n2;
        if (rem < bk) continue;
        let x = rem;
        let bits = 0;
        while (x > 0n) {
            x &= x - 1n;
            bits++;
        }
        if (bits <= k) return k;
    }
    return -1;
};
