var minInteger = function(num, k) {
    const n = num.length;
    const pos = Array.from({ length: 10 }, () => []);
    for (let i = 0; i < n; i++) pos[num.charCodeAt(i) - 48].push(i);
    const ptr = new Int32Array(10);
    const bit = new Int32Array(n + 1);
    function add(i) {
        for (i++; i <= n; i += i & -i) bit[i]++;
    }
    function sum(i) {
        let s = 0;
        for (i++; i > 0; i -= i & -i) s += bit[i];
        return s;
    }
    const res = [];
    for (let step = 0; step < n; step++) {
        for (let d = 0; d <= 9; d++) {
            if (ptr[d] < pos[d].length) {
                const idx = pos[d][ptr[d]];
                const cost = idx - sum(idx);
                if (cost <= k) {
                    k -= cost;
                    add(idx);
                    ptr[d]++;
                    res.push(d);
                    break;
                }
            }
        }
    }
    return res.join('');
};
