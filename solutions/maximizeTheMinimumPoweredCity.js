var maxPower = function(stations, r, k) {
    const n = stations.length;
    const base = new Float64Array(n);
    let win = 0;
    for (let i = 0; i <= r && i < n; i++) {
        win += stations[i];
    }
    for (let i = 0; i < n; i++) {
        base[i] = win;
        if (i - r >= 0) win -= stations[i - r];
        if (i + r + 1 < n) win += stations[i + r + 1];
    }
    let low = base[0];
    for (let i = 1; i < n; i++) {
        if (base[i] < low) low = base[i];
    }
    let high = low + k;
    const diff = new Float64Array(n + 1);
    function canAchieve(target) {
        diff.fill(0);
        let curAdd = 0;
        let used = 0;
        for (let i = 0; i < n; i++) {
            curAdd += diff[i];
            const cur = base[i] + curAdd;
            if (cur < target) {
                const need = target - cur;
                used += need;
                if (used > k) return false;
                curAdd += need;
                const end = i + 2 * r + 1;
                diff[end < n ? end : n] -= need;
            }
        }
        return true;
    }
    while (low < high) {
        const mid = Math.floor((low + high + 1) / 2);
        if (canAchieve(mid)) {
            low = mid;
        } else {
            high = mid - 1;
        }
    }
    return low;
};
