var numberOfAlternatingGroups = function(colors, queries) {
    const n = colors.length;
    const bitCnt = new Int32Array(n + 2);
    const bitSum = new Int32Array(n + 2);
    function add(idx, d) {
        if (idx <= 0) return;
        for (let i = idx; i <= n; i += i & -i) {
            bitCnt[i] += d;
            bitSum[i] += d * idx;
        }
    }
    function query(idx) {
        let c = 0, s = 0;
        for (let i = idx; i > 0; i -= i & -i) {
            c += bitCnt[i];
            s += bitSum[i];
        }
        return [c, s];
    }
    const bad = [];
    for (let i = 0; i < n; i++) {
        if (colors[i] === colors[(i + 1) % n]) bad.push(i);
    }
    function lenBetween(a, b) {
        return a < b ? b - a : b - a + n;
    }
    for (let i = 0; i < bad.length; i++) {
        add(lenBetween(bad[i], bad[(i + 1) % bad.length]), 1);
    }
    function insertBad(pos) {
        let l = 0, r = bad.length;
        while (l < r) {
            const m = (l + r) >> 1;
            if (bad[m] < pos) l = m + 1;
            else r = m;
        }
        if (bad.length === 0) {
            bad.push(pos);
            add(n, 1);
            return;
        }
        const prev = bad[(l - 1 + bad.length) % bad.length];
        const next = bad[l % bad.length];
        add(lenBetween(prev, next), -1);
        add(lenBetween(prev, pos), 1);
        add(lenBetween(pos, next), 1);
        bad.splice(l, 0, pos);
    }
    function removeBad(pos) {
        let l = 0, r = bad.length - 1;
        while (l <= r) {
            const m = (l + r) >> 1;
            if (bad[m] === pos) { l = m; break; }
            if (bad[m] < pos) l = m + 1;
            else r = m - 1;
        }
        if (bad.length === 1) {
            bad.pop();
            add(n, -1);
            return;
        }
        const prev = bad[(l - 1 + bad.length) % bad.length];
        const next = bad[(l + 1) % bad.length];
        add(lenBetween(prev, pos), -1);
        add(lenBetween(pos, next), -1);
        add(lenBetween(prev, next), 1);
        bad.splice(l, 1);
    }
    const ans = [];
    for (const q of queries) {
        if (q[0] === 1) {
            const k = q[1];
            if (bad.length === 0) {
                ans.push(n);
            } else {
                const [cAll, sAll] = query(n);
                const [cLt, sLt] = query(k - 1);
                ans.push((sAll - sLt) - (cAll - cLt) * (k - 1));
            }
        } else {
            const idx = q[1], col = q[2];
            if (colors[idx] === col) continue;
            const prev = (idx - 1 + n) % n;
            const next = (idx + 1) % n;
            const wasBadPrev = colors[prev] === colors[idx];
            const wasBadCur = colors[idx] === colors[next];
            colors[idx] = col;
            const isBadPrev = colors[prev] === colors[idx];
            const isBadCur = colors[idx] === colors[next];
            if (wasBadPrev && !isBadPrev) removeBad(prev);
            else if (!wasBadPrev && isBadPrev) insertBad(prev);
            if (wasBadCur && !isBadCur) removeBad(idx);
            else if (!wasBadCur && isBadCur) insertBad(idx);
        }
    }
    return ans;
};
