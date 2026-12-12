var oddEvenJumps = function(arr) {
    const n = arr.length;
    if (n <= 1) return n;

    const idx = new Int32Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;

    const oddNext = new Int32Array(n).fill(-1);
    const evenNext = new Int32Array(n).fill(-1);
    const st = new Int32Array(n);

    idx.sort((a, b) => arr[a] - arr[b] || a - b);
    let top = 0;
    for (let k = 0; k < n; k++) {
        const i = idx[k];
        while (top > 0 && i > st[top - 1]) {
            oddNext[st[--top]] = i;
        }
        st[top++] = i;
    }

    idx.sort((a, b) => arr[b] - arr[a] || a - b);
    top = 0;
    for (let k = 0; k < n; k++) {
        const i = idx[k];
        while (top > 0 && i > st[top - 1]) {
            evenNext[st[--top]] = i;
        }
        st[top++] = i;
    }

    const odd = new Uint8Array(n);
    const even = new Uint8Array(n);
    odd[n - 1] = 1;
    even[n - 1] = 1;
    let ans = 1;

    for (let i = n - 2; i >= 0; i--) {
        if (oddNext[i] !== -1) odd[i] = even[oddNext[i]];
        if (evenNext[i] !== -1) even[i] = odd[evenNext[i]];
        ans += odd[i];
    }

    return ans;
};
