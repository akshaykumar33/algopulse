var isTransformable = function(s, t) {
    const n = s.length;
    const pos = Array.from({ length: 10 }, () => []);
    for (let i = 0; i < n; i++) {
        pos[s.charCodeAt(i) - 48].push(i);
    }
    const head = new Int32Array(10);
    for (let i = 0; i < n; i++) {
        const d = t.charCodeAt(i) - 48;
        if (head[d] >= pos[d].length) return false;
        const idx = pos[d][head[d]];
        for (let sd = 0; sd < d; sd++) {
            if (head[sd] < pos[sd].length && pos[sd][head[sd]] < idx) {
                return false;
            }
        }
        head[d]++;
    }
    return true;
};
