var countTasks = function(tasks, shifts) {
    const n = tasks.length;
    const pref = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
        pref[i + 1] = pref[i] + tasks[i];
    }
    const total = pref[n];

    const m = shifts.length;
    const ans = new Array(m);
    let done = 0;

    for (let j = 0; j < m; j++) {
        done += shifts[j];
        if (done >= total) {
            ans[j] = 0;
            done = 0;
        } else {
            let lo = 0;
            let hi = n;
            let k = 0;
            while (lo <= hi) {
                const mid = (lo + hi) >> 1;
                if (pref[mid] <= done) {
                    k = mid;
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            ans[j] = n - k;
        }
    }

    return ans;
};
