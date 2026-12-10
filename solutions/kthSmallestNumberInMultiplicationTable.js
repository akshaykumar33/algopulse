var findKthNumber = function(m, n, k) {
    if (m > n) {
        const tmp = m;
        m = n;
        n = tmp;
    }
    let lo = 1;
    let hi = m * n;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        let cnt = 0;
        for (let i = 1; i <= m; i++) {
            const add = Math.floor(mid / i);
            cnt += add < n ? add : n;
        }
        if (cnt >= k) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo;
};
