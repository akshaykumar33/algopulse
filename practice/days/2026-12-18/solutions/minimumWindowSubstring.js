var minWindow = function(s, t) {
    if (t.length > s.length) return '';
    const need = new Int32Array(128);
    let req = 0;
    for (let i = 0; i < t.length; i++) {
        const c = t.charCodeAt(i);
        if (need[c] === 0) req++;
        need[c]++;
    }
    const win = new Int32Array(128);
    let formed = 0, l = 0, bestLen = Infinity, bestL = 0;
    for (let r = 0; r < s.length; r++) {
        const c = s.charCodeAt(r);
        win[c]++;
        if (need[c] > 0 && win[c] === need[c]) formed++;
        while (formed === req) {
            if (r - l + 1 < bestLen) {
                bestLen = r - l + 1;
                bestL = l;
            }
            const lc = s.charCodeAt(l++);
            win[lc]--;
            if (need[lc] > 0 && win[lc] < need[lc]) formed--;
        }
    }
    return bestLen === Infinity ? '' : s.slice(bestL, bestL + bestLen);
};
