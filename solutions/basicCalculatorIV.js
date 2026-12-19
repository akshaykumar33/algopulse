var basicCalculatorIV = function(expression, evalvars, evalints) {
    const env = new Map();
    for (let i = 0; i < evalvars.length; i++) env.set(evalvars[i], evalints[i]);
    function addPoly(a, b, sign) {
        const res = new Map(a);
        for (const [k, v] of b) {
            const nv = (res.get(k) || 0) + sign * v;
            if (nv === 0) res.delete(k);
            else res.set(k, nv);
        }
        return res;
    }
    function mulPoly(a, b) {
        const res = new Map();
        for (const [k1, v1] of a) {
            const p1 = k1 ? k1.split('*') : [];
            for (const [k2, v2] of b) {
                const p2 = k2 ? k2.split('*') : [];
                const merged = p1.concat(p2).sort().join('*');
                const nv = (res.get(merged) || 0) + v1 * v2;
                if (nv === 0) res.delete(merged);
                else res.set(merged, nv);
            }
        }
        return res;
    }
    const tokens = expression.match(/\(|\)|\+|-|\*|[a-z]+|\d+/g) || [];
    let idx = 0;
    function parseExpr() {
        let left = parseTerm();
        while (idx < tokens.length && (tokens[idx] === '+' || tokens[idx] === '-')) {
            const op = tokens[idx++];
            const right = parseTerm();
            left = addPoly(left, right, op === '+' ? 1 : -1);
        }
        return left;
    }
    function parseTerm() {
        let left = parseFactor();
        while (idx < tokens.length && tokens[idx] === '*') {
            idx++;
            const right = parseFactor();
            left = mulPoly(left, right);
        }
        return left;
    }
    function parseFactor() {
        const tok = tokens[idx++];
        if (tok === '(') {
            const res = parseExpr();
            idx++;
            return res;
        }
        const m = new Map();
        if (tok[0] >= '0' && tok[0] <= '9') {
            const v = parseInt(tok, 10);
            if (v !== 0) m.set('', v);
        } else if (env.has(tok)) {
            const v = env.get(tok);
            if (v !== 0) m.set('', v);
        } else {
            m.set(tok, 1);
        }
        return m;
    }
    const poly = parseExpr();
    const keys = Array.from(poly.keys()).sort((a, b) => {
        const da = a ? a.split('*').length : 0;
        const db = b ? b.split('*').length : 0;
        if (da !== db) return db - da;
        return a < b ? -1 : a > b ? 1 : 0;
    });
    return keys.map(k => k ? poly.get(k) + '*' + k : String(poly.get(k)));
};
