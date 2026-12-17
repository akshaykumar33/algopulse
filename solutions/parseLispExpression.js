var evaluate = function(expression) {
    let idx = 0;
    function skipSpace() {
        while (idx < expression.length && expression[idx] === ' ') idx++;
    }
    function readToken() {
        skipSpace();
        let start = idx;
        while (idx < expression.length && expression[idx] !== ' ' && expression[idx] !== ')') idx++;
        return expression.slice(start, idx);
    }
    function evalExpr(env) {
        skipSpace();
        if (expression[idx] !== '(') {
            const tok = readToken();
            if (tok[0] === '-' || (tok[0] >= '0' && tok[0] <= '9')) return parseInt(tok, 10);
            for (let i = env.length - 1; i >= 0; i--) {
                if (env[i].has(tok)) return env[i].get(tok);
            }
            return 0;
        }
        idx++;
        const op = readToken();
        let res = 0;
        if (op === 'add') {
            const a = evalExpr(env);
            const b = evalExpr(env);
            res = a + b;
        } else if (op === 'mult') {
            const a = evalExpr(env);
            const b = evalExpr(env);
            res = a * b;
        } else {
            const scope = new Map();
            env.push(scope);
            while (true) {
                skipSpace();
                if (expression[idx] === '(') {
                    res = evalExpr(env);
                    break;
                }
                const saved = idx;
                const tok = readToken();
                skipSpace();
                if (expression[idx] === ')') {
                    idx = saved;
                    res = evalExpr(env);
                    break;
                }
                const val = evalExpr(env);
                scope.set(tok, val);
            }
            env.pop();
        }
        skipSpace();
        idx++;
        return res;
    }
    return evalExpr([]);
};
