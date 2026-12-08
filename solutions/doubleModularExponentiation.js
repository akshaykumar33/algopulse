var getGoodIndices = function(variables, target) {
    function modPow(a, e, m) {
        let res = 1 % m;
        a %= m;
        while (e > 0) {
            if (e & 1) res = (res * a) % m;
            a = (a * a) % m;
            e >>= 1;
        }
        return res;
    }
    const ans = [];
    for (let i = 0; i < variables.length; i++) {
        const [a, b, c, m] = variables[i];
        const v = modPow(modPow(a, b, 10), c, m);
        if (v === target) ans.push(i);
    }
    return ans;
};
