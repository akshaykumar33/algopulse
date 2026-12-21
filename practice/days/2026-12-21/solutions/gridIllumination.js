var gridIllumination = function(n, lamps, queries) {
    const rows = new Map();
    const cols = new Map();
    const d1 = new Map();
    const d2 = new Map();
    const on = new Map();

    const inc = (mp, key) => mp.set(key, (mp.get(key) || 0) + 1);
    const dec = (mp, key) => {
        const v = mp.get(key);
        if (v === 1) mp.delete(key);
        else mp.set(key, v - 1);
    };

    for (let i = 0; i < lamps.length; i++) {
        const r = lamps[i][0];
        const c = lamps[i][1];
        let set = on.get(r);
        if (!set) {
            set = new Set();
            on.set(r, set);
        }
        if (set.has(c)) continue;
        set.add(c);
        inc(rows, r);
        inc(cols, c);
        inc(d1, r - c);
        inc(d2, r + c);
    }

    const ans = new Array(queries.length);
    for (let i = 0; i < queries.length; i++) {
        const r = queries[i][0];
        const c = queries[i][1];
        if (rows.has(r) || cols.has(c) || d1.has(r - c) || d2.has(r + c)) {
            ans[i] = 1;
        } else {
            ans[i] = 0;
        }
        for (let dr = -1; dr <= 1; dr++) {
            const nr = r + dr;
            if (nr < 0 || nr >= n) continue;
            const set = on.get(nr);
            if (!set) continue;
            for (let dc = -1; dc <= 1; dc++) {
                const nc = c + dc;
                if (set.delete(nc)) {
                    dec(rows, nr);
                    dec(cols, nc);
                    dec(d1, nr - nc);
                    dec(d2, nr + nc);
                }
            }
            if (set.size === 0) on.delete(nr);
        }
    }
    return ans;
};
