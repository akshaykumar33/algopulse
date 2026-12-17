var countComponents = function(nums, threshold) {
    const parent = new Int32Array(threshold + 1);
    for (let i = 0; i <= threshold; i++) parent[i] = i;
    function find(x) {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
    function union(a, b) {
        const ra = find(a), rb = find(b);
        if (ra !== rb) parent[ra] = rb;
    }
    let ans = 0;
    const present = [];
    for (const x of nums) {
        if (x > threshold) {
            ans++;
        } else {
            present.push(x);
            for (let m = x * 2; m <= threshold; m += x) {
                union(x, m);
            }
        }
    }
    const roots = new Set();
    for (const x of present) roots.add(find(x));
    return ans + roots.size;
};
