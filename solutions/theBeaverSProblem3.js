const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let input = [];

rl.on('line', (line) => {
    input.push(line);
}).on('close', () => {
    const n = parseInt(input[0], 10);
    const arr = input[1].split(' ').map(Number);

    if (n < 2) {
        console.log(-1);
        return;
    }

    const freq = new Map();
    for (const x of arr) {
        freq.set(x, (freq.get(x) || 0) + 1);
    }

    let maxLength = 0;

    const sortedHeights = Array.from(freq.keys()).sort((a, b) => a - b);

    if (sortedHeights.length === 0) {
        console.log(-1);
        return;
    }

    let currentSequenceLength = 0;
    if (sortedHeights.length > 0) {
        currentSequenceLength = freq.get(sortedHeights[0]);
        maxLength = currentSequenceLength;
    }

    for (let i = 1; i < sortedHeights.length; i++) {
        if (sortedHeights[i] === sortedHeights[i - 1] + 1) {
            currentSequenceLength += freq.get(sortedHeights[i]);
        } else {
            currentSequenceLength = freq.get(sortedHeights[i]);
        }
        maxLength = Math.max(maxLength, currentSequenceLength);
    }

    if (maxLength < 2) {
        console.log(-1);
    } else {
        console.log(n - maxLength);
    }
});
