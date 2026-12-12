var maxCandies = function(status, candies, keys, containedBoxes, initialBoxes) {
    const n = status.length;
    const open = Uint8Array.from(status);
    const hasBox = new Uint8Array(n);
    const used = new Uint8Array(n);
    const q = [];
    let head = 0;
    let ans = 0;

    for (let i = 0; i < initialBoxes.length; i++) {
        const b = initialBoxes[i];
        hasBox[b] = 1;
        if (open[b] && !used[b]) {
            used[b] = 1;
            q.push(b);
        }
    }

    while (head < q.length) {
        const u = q[head++];
        ans += candies[u];
        const ks = keys[u];
        for (let i = 0; i < ks.length; i++) {
            const k = ks[i];
            open[k] = 1;
            if (hasBox[k] && !used[k]) {
                used[k] = 1;
                q.push(k);
            }
        }
        const bs = containedBoxes[u];
        for (let i = 0; i < bs.length; i++) {
            const v = bs[i];
            hasBox[v] = 1;
            if (open[v] && !used[v]) {
                used[v] = 1;
                q.push(v);
            }
        }
    }

    return ans;
};
