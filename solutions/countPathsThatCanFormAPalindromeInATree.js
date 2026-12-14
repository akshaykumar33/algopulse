var countPalindromePaths = function(parent, s) {
    const n = parent.length;
    const head = new Int32Array(n).fill(-1);
    const next = new Int32Array(n).fill(-1);
    for (let i = 1; i < n; i++) {
        const p = parent[i];
        next[i] = head[p];
        head[p] = i;
    }
    const masks = new Int32Array(n);
    const q = new Int32Array(n);
    let qh = 0;
    let qt = 0;
    q[qt++] = 0;
    while (qh < qt) {
        const u = q[qh++];
        const um = masks[u];
        for (let v = head[u]; v !== -1; v = next[v]) {
            masks[v] = um ^ (1 << (s.charCodeAt(v) - 97));
            q[qt++] = v;
        }
    }
    const freq = new Map();
    let ans = 0;
    for (let i = 0; i < n; i++) {
        const m = masks[i];
        ans += freq.get(m) || 0;
        for (let b = 0; b < 26; b++) {
            ans += freq.get(m ^ (1 << b)) || 0;
        }
        freq.set(m, (freq.get(m) || 0) + 1);
    }
    return ans;
};
