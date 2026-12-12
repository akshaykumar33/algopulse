var checkPartitioning = function(s) {
    const n = s.length;
    const pal = new Uint8Array(n * n);
    for (let i = n - 1; i >= 0; i--) {
        pal[i * n + i] = 1;
        for (let j = i + 1; j < n; j++) {
            if (s.charCodeAt(i) === s.charCodeAt(j) && (j === i + 1 || pal[(i + 1) * n + j - 1])) {
                pal[i * n + j] = 1;
            }
        }
    }
    for (let i = 0; i < n - 2; i++) {
        if (!pal[i]) continue;
        const base = (i + 1) * n;
        for (let j = i + 1; j < n - 1; j++) {
            if (pal[base + j] && pal[(j + 1) * n + n - 1]) return true;
        }
    }
    return false;
};
