var smallestGoodBase = function(n) {
    const N = BigInt(n);
    let maxM = 0;
    let tmp = N;
    while (tmp > 0n) {
        maxM++;
        tmp >>= 1n;
    }
    for (let m = maxM; m >= 3; m--) {
        let lo = 2n;
        let hi = N - 1n;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1n;
            let sum = 1n;
            let cur = 1n;
            let over = false;
            for (let i = 1; i < m; i++) {
                cur *= mid;
                sum += cur;
                if (sum > N) {
                    over = true;
                    break;
                }
            }
            if (!over && sum === N) return mid.toString();
            if (over || sum > N) hi = mid - 1n;
            else lo = mid + 1n;
        }
    }
    return (N - 1n).toString();
};
