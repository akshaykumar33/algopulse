var shortestSequence = function(rolls, k) {
    const seen = new Int32Array(k + 1);
    let round = 1;
    let cnt = 0;
    for (let i = 0; i < rolls.length; i++) {
        const x = rolls[i];
        if (seen[x] !== round) {
            seen[x] = round;
            cnt++;
            if (cnt === k) {
                round++;
                cnt = 0;
            }
        }
    }
    return round;
};
