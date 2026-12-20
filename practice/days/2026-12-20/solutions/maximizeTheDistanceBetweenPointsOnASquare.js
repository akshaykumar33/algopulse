var maxDistance = function(side, points, k) {
    const n = points.length;
    const P = 4 * side;
    const pos = new Float64Array(n);
    for (let i = 0; i < n; i++) {
        const x = points[i][0];
        const y = points[i][1];
        if (y === 0) pos[i] = x;
        else if (x === side) pos[i] = side + y;
        else if (y === side) pos[i] = 3 * side - x;
        else pos[i] = 4 * side - y;
    }
    pos.sort();
    const a = new Float64Array(2 * n);
    for (let i = 0; i < n; i++) {
        a[i] = pos[i];
        a[i + n] = pos[i] + P;
    }
    const nxt = new Int32Array(2 * n);
    const can = (d) => {
        let r = 0;
        for (let i = 0; i < 2 * n; i++) {
            if (r < i) r = i;
            const target = a[i] + d;
            while (r < 2 * n && a[r] < target) r++;
            nxt[i] = r;
        }
        for (let i = 0; i < n; i++) {
            const limit = a[i] + P - d;
            let cur = i;
            let ok = true;
            for (let step = 1; step < k; step++) {
                cur = nxt[cur];
                if (cur >= 2 * n || a[cur] > limit) {
                    ok = false;
                    break;
                }
            }
            if (ok) return true;
        }
        return false;
    };
    let lo = 1;
    let hi = side;
    let ans = 1;
    while (lo <= hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (can(mid)) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return ans;
};
