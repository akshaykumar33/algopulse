var maximumSum = function(nums, m, l, r) {
    const n = nums.length;
    const pref = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + nums[i];

    const dq = new Int32Array(n + 2);
    let maxSingle = -Infinity;
    let head = 0;
    let tail = 0;
    for (let i = l; i <= n; i++) {
        const addIdx = i - l;
        while (tail > head && pref[dq[tail - 1]] >= pref[addIdx]) tail--;
        dq[tail++] = addIdx;
        while (head < tail && dq[head] < i - r) head++;
        const cand = pref[i] - pref[dq[head]];
        if (cand > maxSingle) maxSingle = cand;
    }
    if (maxSingle <= 0) return maxSingle;

    const dp = new Float64Array(n + 1);
    const cnt = new Int32Array(n + 1);
    const valArr = new Float64Array(n + 1);

    const run = (lam) => {
        dp[0] = 0;
        cnt[0] = 0;
        let h = 0;
        let t = 0;
        for (let i = 1; i <= n; i++) {
            dp[i] = dp[i - 1];
            cnt[i] = cnt[i - 1];
            if (i >= l) {
                const j = i - l;
                const vj = dp[j] - pref[j];
                valArr[j] = vj;
                while (t > h) {
                    const back = dq[t - 1];
                    if (valArr[back] < vj || (valArr[back] === vj && cnt[back] > cnt[j])) {
                        t--;
                    } else {
                        break;
                    }
                }
                dq[t++] = j;
                while (h < t && dq[h] < i - r) h++;
                const bestJ = dq[h];
                const cand = valArr[bestJ] + pref[i] - lam;
                const candCnt = cnt[bestJ] + 1;
                if (cand > dp[i] || (cand === dp[i] && candCnt < cnt[i])) {
                    dp[i] = cand;
                    cnt[i] = candCnt;
                }
            }
        }
        return [dp[n], cnt[n]];
    };

    const zero = run(0);
    if (zero[1] <= m) return zero[0];

    let lo = 0;
    let hi = maxSingle;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        const res = run(mid);
        if (res[1] <= m) hi = mid;
        else lo = mid + 1;
    }
    const finalRes = run(lo);
    return finalRes[0] + m * lo;
};
