var scoreOfStudents = function(s, answers) {
    let correct = 0;
    let term = s.charCodeAt(0) - 48;
    for (let i = 1; i < s.length; i += 2) {
        const val = s.charCodeAt(i + 1) - 48;
        if (s[i] === '*') {
            term *= val;
        } else {
            correct += term;
            term = val;
        }
    }
    correct += term;

    const m = (s.length + 1) >> 1;
    const dp = Array.from({ length: m }, () => new Array(m));
    const over = Array.from({ length: m }, () => new Uint8Array(m));
    for (let i = 0; i < m; i++) {
        dp[i][i] = [s.charCodeAt(i * 2) - 48];
    }
    const seen = new Int32Array(1001);
    let tag = 0;
    for (let len = 2; len <= m; len++) {
        for (let i = 0; i <= m - len; i++) {
            const j = i + len - 1;
            tag++;
            const cur = [];
            let curOver = 0;
            for (let k = i; k < j; k++) {
                const op = s[k * 2 + 1];
                const leftVals = dp[i][k];
                const rightVals = dp[k + 1][j];
                const leftOver = over[i][k];
                const rightOver = over[k + 1][j];
                if (op === '+') {
                    if (leftOver || rightOver) curOver = 1;
                    for (let aIdx = 0; aIdx < leftVals.length; aIdx++) {
                        const a = leftVals[aIdx];
                        for (let bIdx = 0; bIdx < rightVals.length; bIdx++) {
                            const sum = a + rightVals[bIdx];
                            if (sum > 1000) {
                                curOver = 1;
                                break;
                            }
                            if (seen[sum] !== tag) {
                                seen[sum] = tag;
                                cur.push(sum);
                            }
                        }
                    }
                } else {
                    const leftHasZero = leftVals.length > 0 && leftVals[0] === 0;
                    const rightHasZero = rightVals.length > 0 && rightVals[0] === 0;
                    if (leftHasZero || rightHasZero) {
                        if (seen[0] !== tag) {
                            seen[0] = tag;
                            cur.push(0);
                        }
                    }
                    const leftHasPos = leftOver || (leftVals.length > 0 && leftVals[leftVals.length - 1] > 0);
                    const rightHasPos = rightOver || (rightVals.length > 0 && rightVals[rightVals.length - 1] > 0);
                    if ((leftOver && rightHasPos) || (rightOver && leftHasPos)) {
                        curOver = 1;
                    }
                    for (let aIdx = 0; aIdx < leftVals.length; aIdx++) {
                        const a = leftVals[aIdx];
                        if (a === 0) continue;
                        for (let bIdx = 0; bIdx < rightVals.length; bIdx++) {
                            const b = rightVals[bIdx];
                            if (b === 0) continue;
                            const prod = a * b;
                            if (prod > 1000) {
                                curOver = 1;
                                break;
                            }
                            if (seen[prod] !== tag) {
                                seen[prod] = tag;
                                cur.push(prod);
                            }
                        }
                    }
                }
            }
            cur.sort((a, b) => a - b);
            dp[i][j] = cur;
            over[i][j] = curOver;
        }
    }

    const possible = new Uint8Array(1001);
    const rootVals = dp[0][m - 1];
    for (let i = 0; i < rootVals.length; i++) {
        possible[rootVals[i]] = 1;
    }
    let score = 0;
    for (let i = 0; i < answers.length; i++) {
        const a = answers[i];
        if (a === correct) {
            score += 5;
        } else if (a <= 1000 && possible[a]) {
            score += 2;
        }
    }
    return score;
};
