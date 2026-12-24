var numberOfComponents = function(properties, k) {
    const n = properties.length;
    const m0 = new Uint32Array(n);
    const m1 = new Uint32Array(n);
    const m2 = new Uint32Array(n);
    const m3 = new Uint32Array(n);
    for (let i = 0; i < n; i++) {
        const row = properties[i];
        for (let j = 0; j < row.length; j++) {
            const v = row[j] - 1;
            const q = v >> 5;
            const bit = 1 << (v & 31);
            if (q === 0) m0[i] |= bit;
            else if (q === 1) m1[i] |= bit;
            else if (q === 2) m2[i] |= bit;
            else m3[i] |= bit;
        }
    }
    const parent = new Int32Array(n);
    for (let i = 0; i < n; i++) parent[i] = i;
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    const pop = (x) => {
        x = x - ((x >>> 1) & 0x55555555);
        x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
        return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
    };
    let comps = n;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const c = pop(m0[i] & m0[j]) + pop(m1[i] & m1[j]) + pop(m2[i] & m2[j]) + pop(m3[i] & m3[j]);
            if (c >= k) {
                const ri = find(i);
                const rj = find(j);
                if (ri !== rj) {
                    parent[ri] = rj;
                    comps--;
                }
            }
        }
    }
    return comps;
};
