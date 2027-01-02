var maximumRequests = function(n, requests) {
    const m = requests.length;
    const bal = new Int32Array(n);
    let ans = 0;
    const total = 1 << m;
    for (let mask = 1; mask < total; mask++) {
        let cnt = 0;
        let tmp = mask;
        while (tmp) {
            tmp &= tmp - 1;
            cnt++;
        }
        if (cnt <= ans) continue;
        bal.fill(0);
        for (let i = 0; i < m; i++) {
            if (mask & (1 << i)) {
                bal[requests[i][0]]--;
                bal[requests[i][1]]++;
            }
        }
        let ok = true;
        for (let j = 0; j < n; j++) {
            if (bal[j] !== 0) {
                ok = false;
                break;
            }
        }
        if (ok) ans = cnt;
    }
    return ans;
};
