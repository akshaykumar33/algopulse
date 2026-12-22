var minTimeMaxPower = function(n, edges, power, cost, source, target) {
    if (source === target) return [0, power];

    const adj = new Array(n);
    for (let i = 0; i < n; i++) adj[i] = [];
    for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        adj[e[0]].push([e[1], e[2]]);
    }

    const P = power + 1;
    const bestTime = new Float64Array(n * P);
    bestTime.fill(Infinity);
    bestTime[source * P + power] = 0;

    const heapTime = [];
    const heapRem = [];
    const heapNode = [];

    function push(t, r, u) {
        let i = heapTime.length;
        heapTime.push(t);
        heapRem.push(r);
        heapNode.push(u);
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heapTime[p] < heapTime[i] || (heapTime[p] === heapTime[i] && heapRem[p] >= heapRem[i])) break;
            const tt = heapTime[p]; heapTime[p] = heapTime[i]; heapTime[i] = tt;
            const tr = heapRem[p]; heapRem[p] = heapRem[i]; heapRem[i] = tr;
            const tn = heapNode[p]; heapNode[p] = heapNode[i]; heapNode[i] = tn;
            i = p;
        }
    }

    function pop() {
        const resT = heapTime[0];
        const resR = heapRem[0];
        const resN = heapNode[0];
        const last = heapTime.length - 1;
        const lt = heapTime.pop();
        const lr = heapRem.pop();
        const ln = heapNode.pop();
        if (last > 0) {
            heapTime[0] = lt;
            heapRem[0] = lr;
            heapNode[0] = ln;
            let i = 0;
            while (true) {
                const l = i * 2 + 1;
                const r = l + 1;
                let sm = i;
                if (l < last && (heapTime[l] < heapTime[sm] || (heapTime[l] === heapTime[sm] && heapRem[l] > heapRem[sm]))) sm = l;
                if (r < last && (heapTime[r] < heapTime[sm] || (heapTime[r] === heapTime[sm] && heapRem[r] > heapRem[sm]))) sm = r;
                if (sm === i) break;
                const tt = heapTime[i]; heapTime[i] = heapTime[sm]; heapTime[sm] = tt;
                const tr = heapRem[i]; heapRem[i] = heapRem[sm]; heapRem[sm] = tr;
                const tn = heapNode[i]; heapNode[i] = heapNode[sm]; heapNode[sm] = tn;
                i = sm;
            }
        }
        return [resT, resR, resN];
    }

    const maxSettledPower = new Int32Array(n);
    maxSettledPower.fill(-1);

    push(0, power, source);

    while (heapTime.length > 0) {
        const [t, r, u] = pop();
        if (r <= maxSettledPower[u]) continue;
        if (t > bestTime[u * P + r]) continue;
        maxSettledPower[u] = r;
        if (u === target) return [t, r];
        const cu = cost[u];
        if (r < cu) continue;
        const nr = r - cu;
        const list = adj[u];
        for (let i = 0; i < list.length; i++) {
            const v = list[i][0];
            if (nr <= maxSettledPower[v]) continue;
            const nt = t + list[i][1];
            const key = v * P + nr;
            if (nt < bestTime[key]) {
                bestTime[key] = nt;
                push(nt, nr, v);
            }
        }
    }

    return [-1, -1];
};
