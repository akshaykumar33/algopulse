var preimageSizeFZF = function(k) {
    const zeros = (x) => {
        let res = 0;
        while (x >= 5) {
            x = Math.floor(x / 5);
            res += x;
        }
        return res;
    };
    let lo = 0;
    let hi = 5 * (k + 1);
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (zeros(mid) < k) lo = mid + 1;
        else hi = mid;
    }
    return zeros(lo) === k ? 5 : 0;
};
