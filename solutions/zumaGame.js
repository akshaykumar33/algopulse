var findMinStep = function(board, hand) {
    function clean(s) {
        let changed = true;
        while (changed) {
            changed = false;
            let i = 0;
            while (i < s.length) {
                let j = i;
                while (j < s.length && s[j] === s[i]) j++;
                if (j - i >= 3) {
                    s = s.slice(0, i) + s.slice(j);
                    changed = true;
                    break;
                }
                i = j;
            }
        }
        return s;
    }
    const sortedHand = hand.split('').sort().join('');
    const vis = new Set();
    const start = board + '#' + sortedHand;
    vis.add(start);
    const q = [[board, sortedHand, 0]];
    let head = 0;
    while (head < q.length) {
        const [b, h, step] = q[head++];
        for (let i = 0; i <= b.length; i++) {
            for (let j = 0; j < h.length; j++) {
                if (j > 0 && h[j] === h[j - 1]) continue;
                if (i > 0 && b[i - 1] === h[j]) continue;
                let pick = false;
                if (i < b.length && b[i] === h[j]) pick = true;
                if (i > 0 && i < b.length && b[i - 1] === b[i] && b[i] !== h[j]) pick = true;
                if (!pick) continue;
                const nb = clean(b.slice(0, i) + h[j] + b.slice(i));
                if (nb.length === 0) return step + 1;
                const nh = h.slice(0, j) + h.slice(j + 1);
                const key = nb + '#' + nh;
                if (!vis.has(key)) {
                    vis.add(key);
                    q.push([nb, nh, step + 1]);
                }
            }
        }
    }
    return -1;
};
