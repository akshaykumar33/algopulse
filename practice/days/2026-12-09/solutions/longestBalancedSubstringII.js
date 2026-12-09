var longestBalanced = function(s) {
    const n = s.length;
    let ans = 1;
    let run = 1;
    for (let i = 1; i < n; i++) {
        if (s[i] === s[i - 1]) {
            run++;
            if (run > ans) ans = run;
        } else {
            run = 1;
        }
    }

    const size = 2 * n + 1;
    const first = new Int32Array(size);
    const verArr = new Int32Array(size);
    let ver = 0;

    const solveTwo = (c1, c2, bad) => {
        ver++;
        let diff = 0;
        first[n] = -1;
        verArr[n] = ver;
        for (let i = 0; i < n; i++) {
            const ch = s[i];
            if (ch === bad) {
                ver++;
                diff = 0;
                first[n] = i;
                verArr[n] = ver;
            } else {
                if (ch === c1) diff++;
                else diff--;
                const idx = diff + n;
                if (verArr[idx] === ver) {
                    const len = i - first[idx];
                    if (len > ans) ans = len;
                } else {
                    verArr[idx] = ver;
                    first[idx] = i;
                }
            }
        }
    };

    solveTwo('a', 'b', 'c');
    solveTwo('a', 'c', 'b');
    solveTwo('b', 'c', 'a');

    const map = new Map();
    const base = 2 * n + 5;
    map.set(n * base + n, -1);
    let ca = 0;
    let cb = 0;
    let cc = 0;
    for (let i = 0; i < n; i++) {
        const ch = s[i];
        if (ch === 'a') ca++;
        else if (ch === 'b') cb++;
        else cc++;
        const key = (ca - cb + n) * base + (cb - cc + n);
        const prev = map.get(key);
        if (prev !== undefined) {
            const len = i - prev;
            if (len > ans) ans = len;
        } else {
            map.set(key, i);
        }
    }

    return ans;
};
