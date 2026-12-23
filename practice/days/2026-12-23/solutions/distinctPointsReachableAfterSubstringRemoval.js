var distinctPoints = function(s, k) {
    const n = s.length;
    const seen = new Set();
    let dx = 0;
    let dy = 0;
    for (let i = 0; i < n; i++) {
        const ch = s.charCodeAt(i);
        if (ch === 85) dy++;
        else if (ch === 68) dy--;
        else if (ch === 76) dx--;
        else dx++;
        if (i >= k) {
            const old = s.charCodeAt(i - k);
            if (old === 85) dy--;
            else if (old === 68) dy++;
            else if (old === 76) dx++;
            else dx--;
        }
        if (i >= k - 1) {
            seen.add((dx + 100005) * 200011 + (dy + 100005));
        }
    }
    return seen.size;
};
