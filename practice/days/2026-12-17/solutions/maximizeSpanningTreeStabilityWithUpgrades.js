var maxStability = function(n, edges, k) {
    const parent = new Int32Array(n);
    function find(x) {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
    function can(mid) {
        for (let i = 0; i < n; i++) parent[i] = i;
        let comps = n;
        for (const [u, v, s, must] of edges) {
            if (must === 1) {
                if (s < mid) return false;
                const ru = find(u), rv = find(v);
                if (ru === rv) return false;
                parent[ru] = rv;
                comps--;
            }
        }
        for (const [u, v, s, must] of edges) {
            if (must === 0 && s >= mid) {
                const ru = find(u), rv = find(v);
                if (ru !== rv) {
                    parent[ru] = rv;
                    comps--;
                }
            }
        }
        let used = 0;
        for (const [u, v, s, must] of edges) {
            if (must === 0 && s < mid && s * 2 >= mid) {
                const ru = find(u), rv = find(v);
                if (ru !== rv) {
                    if (used === k) break;
                    parent[ru] = rv;
                    comps--;
                    used++;
                }
            }
        }
        return comps === 1;
    }
    let lo = 1, hi = 200000, ans = -1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (can(mid)) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return ans;
};
