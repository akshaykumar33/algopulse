var maxTaskAssign = function(tasks, workers, pills, strength) {
    tasks.sort((a, b) => a - b);
    workers.sort((a, b) => a - b);
    const n = tasks.length, m = workers.length;
    function can(k) {
        const dq = [];
        let head = 0;
        let wi = m - 1;
        let p = pills;
        for (let ti = k - 1; ti >= 0; ti--) {
            const t = tasks[ti];
            while (wi >= m - k && workers[wi] + strength >= t) {
                dq.push(workers[wi--]);
            }
            if (head >= dq.length) return false;
            if (dq[head] >= t) {
                head++;
            } else {
                if (p === 0) return false;
                p--;
                dq.pop();
            }
        }
        return true;
    }
    let lo = 0, hi = Math.min(n, m), ans = 0;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (can(mid)) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return ans;
};
