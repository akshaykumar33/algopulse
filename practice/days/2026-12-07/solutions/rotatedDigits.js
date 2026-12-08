var rotatedDigits = function(n) {
    let ans = 0;
    for (let i = 1; i <= n; i++) {
        let x = i;
        let diff = false;
        let ok = true;
        while (x > 0) {
            const d = x % 10;
            if (d === 3 || d === 4 || d === 7) { ok = false; break; }
            if (d === 2 || d === 5 || d === 6 || d === 9) diff = true;
            x = Math.floor(x / 10);
        }
        if (ok && diff) ans++;
    }
    return ans;
};
