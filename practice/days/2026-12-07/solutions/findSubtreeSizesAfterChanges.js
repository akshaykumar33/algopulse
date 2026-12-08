var findSubtreeSizes = function(parent, s) {
    const n = parent.length;
    const ch = Array.from({ length: n }, () => []);
    for (let i = 1; i < n; i++) ch[parent[i]].push(i);
    const newParent = parent.slice();
    const last = new Int32Array(26).fill(-1);
    const stkNode = [0];
    const stkStep = [0];
    const stkPrev = [-1];
    while (stkNode.length > 0) {
        const u = stkNode[stkNode.length - 1];
        const step = stkStep[stkStep.length - 1];
        const code = s.charCodeAt(u) - 97;
        if (step === 0) {
            if (u > 0 && last[code] !== -1) newParent[u] = last[code];
            stkPrev[stkPrev.length - 1] = last[code];
            last[code] = u;
        }
        if (step < ch[u].length) {
            stkStep[stkStep.length - 1]++;
            stkNode.push(ch[u][step]);
            stkStep.push(0);
            stkPrev.push(-1);
        } else {
            last[code] = stkPrev.pop();
            stkNode.pop();
            stkStep.pop();
        }
    }
    const sz = new Int32Array(n).fill(1);
    const nCh = Array.from({ length: n }, () => []);
    for (let i = 1; i < n; i++) nCh[newParent[i]].push(i);
    const order = [0];
    for (let i = 0; i < order.length; i++) {
        const u = order[i];
        for (let j = 0; j < nCh[u].length; j++) order.push(nCh[u][j]);
    }
    for (let i = order.length - 1; i >= 1; i--) {
        const u = order[i];
        sz[newParent[u]] += sz[u];
    }
    return Array.from(sz);
};
