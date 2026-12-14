var groupStrings = function(words) {
    const maskId = new Map();
    const counts = [];
    const masks = [];
    for (let i = 0; i < words.length; i++) {
        const w = words[i];
        let mask = 0;
        for (let j = 0; j < w.length; j++) {
            mask |= 1 << (w.charCodeAt(j) - 97);
        }
        let id = maskId.get(mask);
        if (id === undefined) {
            id = masks.length;
            maskId.set(mask, id);
            masks.push(mask);
            counts.push(1);
        } else {
            counts[id]++;
        }
    }
    const m = masks.length;
    const parent = new Int32Array(m);
    const sz = new Int32Array(m);
    let groups = m;
    let maxSz = 0;
    for (let i = 0; i < m; i++) {
        parent[i] = i;
        sz[i] = counts[i];
        if (sz[i] > maxSz) maxSz = sz[i];
    }
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    const union = (a, b) => {
        let ra = find(a);
        let rb = find(b);
        if (ra === rb) return;
        if (sz[ra] < sz[rb]) {
            const tmp = ra;
            ra = rb;
            rb = tmp;
        }
        parent[rb] = ra;
        sz[ra] += sz[rb];
        if (sz[ra] > maxSz) maxSz = sz[ra];
        groups--;
    };
    const delMap = new Map();
    for (let id = 0; id < m; id++) {
        const mask = masks[id];
        let tmp = mask;
        while (tmp !== 0) {
            const lsb = tmp & -tmp;
            const del = mask ^ lsb;
            const direct = maskId.get(del);
            if (direct !== undefined) union(id, direct);
            const owner = delMap.get(del);
            if (owner !== undefined) union(id, owner);
            else delMap.set(del, id);
            tmp ^= lsb;
        }
    }
    return [groups, maxSz];
};
