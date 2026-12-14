var findKthSmallest = function(coins, k) {
    const sorted = coins.slice().sort((a, b) => a - b);
    const base = [];
    for (let i = 0; i < sorted.length; i++) {
        let ok = true;
        for (let j = 0; j < base.length; j++) {
            if (sorted[i] % base[j] === 0) {
                ok = false;
                break;
            }
        }
        if (ok) base.push(sorted[i]);
    }
    const high = k * base[0];
    const gcd = (a, b) => {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };
    const lcms = [];
    const signs = [];
    const dfs = (idx, curLcm, sign) => {
        for (let i = idx; i < base.length; i++) {
            const c = base[i];
            const nxt = (curLcm / gcd(curLcm, c)) * c;
            if (nxt <= high) {
                lcms.push(nxt);
                signs.push(sign);
                dfs(i + 1, nxt, -sign);
            }
        }
    };
    dfs(0, 1, 1);
    let lo = 1;
    let hi = high;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        let cnt = 0;
        for (let i = 0; i < lcms.length; i++) {
            cnt += signs[i] * Math.floor(mid / lcms[i]);
        }
        if (cnt >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
};
