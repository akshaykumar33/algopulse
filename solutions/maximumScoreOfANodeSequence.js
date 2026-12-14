var maximumScore = function(scores, edges) {
    const n = scores.length;
    const top = Array.from({ length: n }, () => []);
    const addNbr = (u, v) => {
        const arr = top[u];
        const sv = scores[v];
        if (arr.length < 3) {
            arr.push(v);
            let i = arr.length - 1;
            while (i > 0 && scores[arr[i]] > scores[arr[i - 1]]) {
                const tmp = arr[i];
                arr[i] = arr[i - 1];
                arr[i - 1] = tmp;
                i--;
            }
        } else if (sv > scores[arr[2]]) {
            arr[2] = v;
            let i = 2;
            while (i > 0 && scores[arr[i]] > scores[arr[i - 1]]) {
                const tmp = arr[i];
                arr[i] = arr[i - 1];
                arr[i - 1] = tmp;
                i--;
            }
        }
    };
    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        addNbr(u, v);
        addNbr(v, u);
    }
    let ans = -1;
    for (let i = 0; i < edges.length; i++) {
        const b = edges[i][0];
        const c = edges[i][1];
        const base = scores[b] + scores[c];
        const nb = top[b];
        const nc = top[c];
        for (let p = 0; p < nb.length; p++) {
            const a = nb[p];
            if (a === c) continue;
            for (let q = 0; q < nc.length; q++) {
                const d = nc[q];
                if (d === b || d === a) continue;
                const cand = base + scores[a] + scores[d];
                if (cand > ans) ans = cand;
            }
        }
    }
    return ans;
};
