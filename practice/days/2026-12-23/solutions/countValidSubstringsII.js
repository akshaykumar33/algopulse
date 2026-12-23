var countValidSubstrings = function(s) {
    const n = s.length;
    let a = 0;
    let b = 0;
    let c = 0;
    let ab = 0;
    let bc = 0;
    let abc = 0;
    let l = 0;
    let ans = 0;
    for (let r = 0; r < n; r++) {
        const ch = s.charCodeAt(r);
        if (ch === 97) {
            a++;
        } else if (ch === 98) {
            b++;
            ab += a;
        } else {
            c++;
            bc += b;
            abc += ab;
        }
        while (abc > 0) {
            const left = s.charCodeAt(l);
            if (left === 97) {
                a--;
                ab -= b;
                abc -= bc;
            } else if (left === 98) {
                b--;
                bc -= c;
            } else {
                c--;
            }
            l++;
        }
        ans += r - l + 1;
    }
    return ans;
};
