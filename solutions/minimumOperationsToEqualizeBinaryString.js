var minOperations = function(s, k) {
    const n = s.length;
    let z0 = 0;
    for (let i = 0; i < n; i++) if (s[i] === '0') z0++;
    if (z0 === 0) return 0;
    const dist = new Int32Array(n + 1).fill(-1);
    const next = new Int32Array(n + 3);
    for (let i = 0; i <= n + 2; i++) next[i] = i;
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
    dist[z0] = 0;
    next[z0] = find(z0 + 2);
    const q = [z0];
    let head = 0;
    while (head < q.length) {
        const z = q[head++];
        const d = dist[z];
        const minX = Math.max(0, k - (n - z));
        const maxX = Math.min(k, z);
        const L = z + k - 2 * maxX;
        const R = z + k - 2 * minX;
        for (let nz = find(L); nz <= R; nz = find(nz)) {
            dist[nz] = d + 1;
            if (nz === 0) return d + 1;
            next[nz] = find(nz + 2);
            q.push(nz);
        }
    }
    return -1;
};
