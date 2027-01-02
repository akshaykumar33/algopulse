var maxRepeating = function(sequence, word) {
    let k = 0;
    let cur = word;
    while (sequence.includes(cur)) {
        k++;
        cur += word;
    }
    return k;
};
