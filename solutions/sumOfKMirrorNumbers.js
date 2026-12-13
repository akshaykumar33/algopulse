var kMirror = function(k, n) {
    const digits = new Int32Array(64);
    let sum = 0;
    let cnt = 0;
    for (let len = 1; ; len++) {
        const halfLen = (len + 1) >> 1;
        const start = Math.pow(10, halfLen - 1);
        const end = start * 10;
        const odd = len & 1;
        for (let h = start; h < end; h++) {
            let pal = h;
            let tmp = odd ? (h - (h % 10)) / 10 : h;
            while (tmp > 0) {
                const rem = tmp % 10;
                pal = pal * 10 + rem;
                tmp = (tmp - rem) / 10;
            }
            if (pal % k === 0) continue;
            let x = pal;
            let d = 0;
            while (x > 0) {
                const rem = x % k;
                digits[d++] = rem;
                x = (x - rem) / k;
            }
            let ok = true;
            for (let l = 0, r = d - 1; l < r; l++, r--) {
                if (digits[l] !== digits[r]) {
                    ok = false;
                    break;
                }
            }
            if (ok) {
                sum += pal;
                cnt++;
                if (cnt === n) return sum;
            }
        }
    }
};
