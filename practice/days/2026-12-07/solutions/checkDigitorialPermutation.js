var isDigitorialPermutation = function(n) {
    const fact = [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880];
    const cnt1 = new Int32Array(10);
    let x = n;
    let sum = 0;
    while (x > 0) {
        const d = x % 10;
        cnt1[d]++;
        sum += fact[d];
        x = Math.floor(x / 10);
    }
    const cnt2 = new Int32Array(10);
    let y = sum;
    while (y > 0) {
        cnt2[y % 10]++;
        y = Math.floor(y / 10);
    }
    for (let d = 0; d < 10; d++) {
        if (cnt1[d] !== cnt2[d]) return false;
    }
    return true;
};
