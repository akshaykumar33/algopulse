var canRemoveAll = function(types, colors, groupSize) {
    const n = types.length;
    const stType = new Int32Array(n);
    const stColor = new Int32Array(n);
    const stCnt = new Int32Array(n);
    let top = 0;
    for (let i = 0; i < n; i++) {
        const t = types[i];
        const c = colors[i];
        const need = groupSize[t];
        if (top > 0 && stType[top - 1] === t && stColor[top - 1] === c) {
            const nc = stCnt[top - 1] + 1;
            if (nc === need) top--;
            else stCnt[top - 1] = nc;
        } else if (need > 1) {
            stType[top] = t;
            stColor[top] = c;
            stCnt[top] = 1;
            top++;
        }
    }
    return top === 0;
};
