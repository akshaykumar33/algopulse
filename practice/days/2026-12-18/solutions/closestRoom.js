var closestRoom = function(rooms, queries) {
    rooms.sort((a, b) => b[1] - a[1]);
    const qIdx = Array.from({ length: queries.length }, (_, i) => i);
    qIdx.sort((a, b) => queries[b][1] - queries[a][1]);
    const ids = [];
    function insert(val) {
        let l = 0, r = ids.length;
        while (l < r) {
            const m = (l + r) >> 1;
            if (ids[m] < val) l = m + 1;
            else r = m;
        }
        ids.splice(l, 0, val);
    }
    const ans = new Array(queries.length).fill(-1);
    let ri = 0;
    for (const qi of qIdx) {
        const [pref, minSize] = queries[qi];
        while (ri < rooms.length && rooms[ri][1] >= minSize) {
            insert(rooms[ri][0]);
            ri++;
        }
        if (ids.length === 0) continue;
        let l = 0, r = ids.length;
        while (l < r) {
            const m = (l + r) >> 1;
            if (ids[m] < pref) l = m + 1;
            else r = m;
        }
        let best = -1, bestDiff = Infinity;
        if (l < ids.length) {
            best = ids[l];
            bestDiff = Math.abs(ids[l] - pref);
        }
        if (l > 0) {
            const d = Math.abs(ids[l - 1] - pref);
            if (d <= bestDiff) {
                best = ids[l - 1];
            }
        }
        ans[qi] = best;
    }
    return ans;
};
