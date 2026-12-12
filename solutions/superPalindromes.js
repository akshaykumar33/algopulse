var superpalindromesInRange = function(left, right) {
    const L = BigInt(left);
    const R = BigInt(right);
    const isPal = (x) => {
        const s = x.toString();
        let l = 0;
        let r = s.length - 1;
        while (l < r) {
            if (s.charCodeAt(l++) !== s.charCodeAt(r--)) return false;
        }
        return true;
    };
    let count = 0;
    for (let k = 1; k < 100000; k++) {
        let pOdd = k;
        let t = (k / 10) | 0;
        while (t > 0) {
            pOdd = pOdd * 10 + (t % 10);
            t = (t / 10) | 0;
        }
        const sqOdd = BigInt(pOdd) * BigInt(pOdd);
        if (sqOdd > R) break;
        if (sqOdd >= L && isPal(sqOdd)) count++;
    }
    for (let k = 1; k < 10000; k++) {
        let pEven = k;
        let t = k;
        while (t > 0) {
            pEven = pEven * 10 + (t % 10);
            t = (t / 10) | 0;
        }
        const sqEven = BigInt(pEven) * BigInt(pEven);
        if (sqEven > R) break;
        if (sqEven >= L && isPal(sqEven)) count++;
    }
    return count;
};
