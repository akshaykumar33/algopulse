var longestCommonPrefix = function(arr1, arr2) {
    const seen = new Set();
    for (let i = 0; i < arr1.length; i++) {
        let x = arr1[i];
        while (x > 0 && !seen.has(x)) {
            seen.add(x);
            x = Math.floor(x / 10);
        }
    }
    let best = 0;
    for (let i = 0; i < arr2.length; i++) {
        let y = arr2[i];
        while (y > 0) {
            if (seen.has(y)) {
                let len = 0;
                let t = y;
                while (t > 0) { len++; t = Math.floor(t / 10); }
                if (len > best) best = len;
                break;
            }
            y = Math.floor(y / 10);
        }
    }
    return best;
};
