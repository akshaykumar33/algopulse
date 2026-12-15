var replaceNonCoprimes = function(nums) {
    const gcd = (a, b) => {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };
    const st = [];
    for (let i = 0; i < nums.length; i++) {
        st.push(nums[i]);
        while (st.length >= 2) {
            const a = st[st.length - 2];
            const b = st[st.length - 1];
            const g = gcd(a, b);
            if (g === 1) break;
            st.pop();
            st[st.length - 1] = (a / g) * b;
        }
    }
    return st;
};
