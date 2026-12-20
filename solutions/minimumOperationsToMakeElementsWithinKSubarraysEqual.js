var minOperations = function(nums, x, k) {
    const n = nums.length;
    const vals = Array.from(new Set(nums)).sort((a, b) => a - b);
    const u = vals.length;
    const rank = new Map();
    for (let i = 0; i < u; i++) rank.set(vals[i], i + 1);

    const bitCnt = new Int32Array(u + 1);
    const bitSum = new Float64Array(u + 1);

    function add(idx, deltaCnt, deltaSum) {
        for (; idx <= u; idx += idx & -idx) {
            bitCnt[idx] += deltaCnt;
            bitSum[idx] += deltaSum;
        }
    }

    function queryCnt(idx) {
        let s = 0;
        for (; idx > 0; idx -= idx & -idx) s += bitCnt[idx];
        return s;
    }

    function querySum(idx) {
        let s = 0;
        for (; idx > 0; idx -= idx & -idx) s += bitSum[idx];
        return s;
    }

    function findKth(target) {
        let idx = 0;
        let bit = 1;
        while ((bit << 1) <= u) bit <<= 1;
        for (; bit > 0; bit >>= 1) {
            const next = idx + bit;
            if (next <= u && bitCnt[next] < target) {
                idx = next;
                target -= bitCnt[next];
            }
        }
        return idx + 1;
    }

    const medPos = (x + 1) >> 1;
    const m = n - x + 1;
    const cost = new Float64Array(m);
    let totalSum = 0;

    for (let i = 0; i < n; i++) {
        const v = nums[i];
        add(rank.get(v), 1, v);
        totalSum += v;
        if (i >= x) {
            const old = nums[i - x];
            add(rank.get(old), -1, -old);
            totalSum -= old;
        }
        if (i >= x - 1) {
            const medIdx = findKth(medPos);
            const medVal = vals[medIdx - 1];
            const leftCnt = queryCnt(medIdx);
            const leftSum = querySum(medIdx);
            const rightCnt = x - leftCnt;
            const rightSum = totalSum - leftSum;
            cost[i - x + 1] = (medVal * leftCnt - leftSum) + (rightSum - medVal * rightCnt);
        }
    }

    const INF = 1e18;
    let prev = new Float64Array(n + 1);
    let cur = new Float64Array(n + 1);

    for (let j = 1; j <= k; j++) {
        cur.fill(INF);
        const start = j * x;
        for (let i = start; i <= n; i++) {
            const take = prev[i - x] + cost[i - x];
            cur[i] = cur[i - 1] < take ? cur[i - 1] : take;
        }
        const tmp = prev;
        prev = cur;
        cur = tmp;
    }

    return prev[n];
};
