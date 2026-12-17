var scheduleCourse = function(courses) {
    courses.sort((a, b) => a[1] - b[1]);
    const heap = [];
    function push(v) {
        heap.push(v);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p] >= heap[i]) break;
            const t = heap[p]; heap[p] = heap[i]; heap[i] = t;
            i = p;
        }
    }
    function pop() {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0, n = heap.length;
            while (true) {
                let s = i, l = 2 * i + 1, r = 2 * i + 2;
                if (l < n && heap[l] > heap[s]) s = l;
                if (r < n && heap[r] > heap[s]) s = r;
                if (s === i) break;
                const t = heap[i]; heap[i] = heap[s]; heap[s] = t;
                i = s;
            }
        }
        return top;
    }
    let time = 0;
    for (const [dur, lastDay] of courses) {
        time += dur;
        push(dur);
        if (time > lastDay) {
            time -= pop();
        }
    }
    return heap.length;
};
