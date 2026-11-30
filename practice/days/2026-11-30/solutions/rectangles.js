const fs = require('fs');

function solve() {
    const lines = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
    let lineIdx = 0;
    const n = parseInt(lines[lineIdx++], 10);

    const rects = [];
    for (let i = 0; i < n; i++) {
        const x1 = parseInt(lines[lineIdx++], 10);
        const y1 = parseInt(lines[lineIdx++], 10);
        const x2 = parseInt(lines[lineIdx++], 10);
        const y2 = parseInt(lines[lineIdx++], 10);
        rects.push({ x1, y1, x2, y2 });
    }

    const prefixMaxX1 = Array(n).fill(0);
    const prefixMaxY1 = Array(n).fill(0);
    const prefixMinX2 = Array(n).fill(0);
    const prefixMinY2 = Array(n).fill(0);

    prefixMaxX1[0] = rects[0].x1;
    prefixMaxY1[0] = rects[0].y1;
    prefixMinX2[0] = rects[0].x2;
    prefixMinY2[0] = rects[0].y2;

    for (let i = 1; i < n; i++) {
        prefixMaxX1[i] = Math.max(prefixMaxX1[i - 1], rects[i].x1);
        prefixMaxY1[i] = Math.max(prefixMaxY1[i - 1], rects[i].y1);
        prefixMinX2[i] = Math.min(prefixMinX2[i - 1], rects[i].x2);
        prefixMinY2[i] = Math.min(prefixMinY2[i - 1], rects[i].y2);
    }

    const suffixMaxX1 = Array(n).fill(0);
    const suffixMaxY1 = Array(n).fill(0);
    const suffixMinX2 = Array(n).fill(0);
    const suffixMinY2 = Array(n).fill(0);

    suffixMaxX1[n - 1] = rects[n - 1].x1;
    suffixMaxY1[n - 1] = rects[n - 1].y1;
    suffixMinX2[n - 1] = rects[n - 1].x2;
    suffixMinY2[n - 1] = rects[n - 1].y2;

    for (let i = n - 2; i >= 0; i--) {
        suffixMaxX1[i] = Math.max(suffixMaxX1[i + 1], rects[i].x1);
        suffixMaxY1[i] = Math.max(suffixMaxY1[i + 1], rects[i].y1);
        suffixMinX2[i] = Math.min(suffixMinX2[i + 1], rects[i].x2);
        suffixMinY2[i] = Math.min(suffixMinY2[i + 1], rects[i].y2);
    }

    for (let i = 0; i < n; i++) {
        let currentMaxX1 = -2e9;
        let currentMaxY1 = -2e9;
        let currentMinX2 = 2e9;
        let currentMinY2 = 2e9;

        if (i > 0) {
            currentMaxX1 = Math.max(currentMaxX1, prefixMaxX1[i - 1]);
            currentMaxY1 = Math.max(currentMaxY1, prefixMaxY1[i - 1]);
            currentMinX2 = Math.min(currentMinX2, prefixMinX2[i - 1]);
            currentMinY2 = Math.min(currentMinY2, prefixMinY2[i - 1]);
        }

        if (i < n - 1) {
            currentMaxX1 = Math.max(currentMaxX1, suffixMaxX1[i + 1]);
            currentMaxY1 = Math.max(currentMaxY1, suffixMaxY1[i + 1]);
            currentMinX2 = Math.min(currentMinX2, suffixMinX2[i + 1]);
            currentMinY2 = Math.min(currentMinY2, suffixMinY2[i + 1]);
        }
        
        if (currentMaxX1 <= currentMinX2 && currentMaxY1 <= currentMinY2) {
            console.log(`${currentMaxX1} ${currentMaxY1}`);
            return;
        }
    }
}

solve();
