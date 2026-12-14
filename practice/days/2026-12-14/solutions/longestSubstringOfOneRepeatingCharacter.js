var longestRepeating = function(s, queryCharacters, queryIndices) {
    const n = s.length;
    const chars = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
        chars[i] = s.charCodeAt(i);
    }
    const sz = 4 * n;
    const pref = new Int32Array(sz);
    const suff = new Int32Array(sz);
    const best = new Int32Array(sz);

    const pull = (node, l, mid, r) => {
        const lc = node << 1;
        const rc = lc | 1;
        const lLen = mid - l + 1;
        const rLen = r - mid;
        const same = chars[mid] === chars[mid + 1];
        pref[node] = pref[lc] + (same && pref[lc] === lLen ? pref[rc] : 0);
        suff[node] = suff[rc] + (same && suff[rc] === rLen ? suff[lc] : 0);
        let b = best[lc] > best[rc] ? best[lc] : best[rc];
        if (same) {
            const cross = suff[lc] + pref[rc];
            if (cross > b) b = cross;
        }
        best[node] = b;
    };

    const build = (node, l, r) => {
        if (l === r) {
            pref[node] = 1;
            suff[node] = 1;
            best[node] = 1;
            return;
        }
        const mid = (l + r) >> 1;
        build(node << 1, l, mid);
        build((node << 1) | 1, mid + 1, r);
        pull(node, l, mid, r);
    };

    const update = (node, l, r, idx) => {
        if (l === r) return;
        const mid = (l + r) >> 1;
        if (idx <= mid) update(node << 1, l, mid, idx);
        else update((node << 1) | 1, mid + 1, r, idx);
        pull(node, l, mid, r);
    };

    build(1, 0, n - 1);
    const k = queryIndices.length;
    const ans = new Array(k);
    for (let i = 0; i < k; i++) {
        const idx = queryIndices[i];
        chars[idx] = queryCharacters.charCodeAt(i);
        update(1, 0, n - 1, idx);
        ans[i] = best[1];
    }
    return ans;
};
