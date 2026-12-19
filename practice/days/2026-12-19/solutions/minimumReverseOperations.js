var minReverseOperations = function(n, p, banned, k) {
    const ans = new Int32Array(n).fill(-1);
    const ban = new Uint8Array(n);
    for (const b of banned) ban[b] = 1;
    const next = new Int32Array(n + 2);
    for (let i = 0; i <= n + 1; i++) next[i] = i;
    function find(x) {
        let r = x;
        while (next[r] !== r) r = next[r];
        let cur = x;
        while (cur !== r) {
            const nx = next[cur];
            next[cur] = r;
            cur = nx;
        }
        return r;
    }
    function erase(x) {
        next[x] = find(x + 2);
    }
    for (const b of banned) erase(b);
    ans[p] = 0;
    erase(p);
    const q = [p];
    let head = 0;
    while (head < q.length) {
        const i = q[head++];
        const lo = Math.max(0, k - 1 - i, i - k + 1);
        const hi = Math.min(n - 1, i + k - 1, 2 * n - k - 1 - i);
        for (let j = find(lo); j <= hi; j = find(j)) {
            ans[j] = ans[i] + 1;
            erase(j);
            q.push(j);
        }
    }
    return Array.from(ans);
};
