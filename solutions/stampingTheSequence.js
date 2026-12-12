var movesToStamp = function(stamp, target) {
    const m = stamp.length;
    const n = target.length;
    const w = n - m + 1;
    const diff = new Int32Array(w);
    const need = Array.from({ length: n }, () => []);
    const q = new Int32Array(w);
    const visited = new Uint8Array(w);
    let head = 0;
    let tail = 0;

    for (let i = 0; i < w; i++) {
        let d = 0;
        for (let j = 0; j < m; j++) {
            if (target.charCodeAt(i + j) !== stamp.charCodeAt(j)) {
                d++;
                need[i + j].push(i);
            }
        }
        diff[i] = d;
        if (d === 0) {
            visited[i] = 1;
            q[tail++] = i;
        }
    }

    const done = new Uint8Array(n);
    let doneCount = 0;
    const res = [];

    while (head < tail) {
        const i = q[head++];
        res.push(i);
        for (let j = 0; j < m; j++) {
            const p = i + j;
            if (!done[p]) {
                done[p] = 1;
                doneCount++;
                const list = need[p];
                for (let k = 0; k < list.length; k++) {
                    const win = list[k];
                    if (--diff[win] === 0 && !visited[win]) {
                        visited[win] = 1;
                        q[tail++] = win;
                    }
                }
            }
        }
    }

    if (doneCount < n) return [];
    res.reverse();
    return res;
};
