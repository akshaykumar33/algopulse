var crackSafe = function(n, k) {
    if (n === 1) {
        let s = '';
        for (let d = 0; d < k; d++) s += d;
        return s;
    }
    const mod = Math.pow(k, n - 1);
    const nextEdge = new Uint8Array(mod);
    const nodeStack = [0];
    const edgeStack = [-1];
    const out = [];
    while (nodeStack.length > 0) {
        const u = nodeStack[nodeStack.length - 1];
        if (nextEdge[u] < k) {
            const d = nextEdge[u]++;
            const v = (u * k + d) % mod;
            nodeStack.push(v);
            edgeStack.push(d);
        } else {
            nodeStack.pop();
            const d = edgeStack.pop();
            if (d !== -1) out.push(d);
        }
    }
    out.reverse();
    return '0'.repeat(n - 1) + out.join('');
};
