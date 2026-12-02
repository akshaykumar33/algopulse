var checkIfPrerequisite = function(numCourses, prerequisites, queries) {
    const reach = Array.from({ length: numCourses }, () => new Uint8Array(numCourses));
    for (const [u, v] of prerequisites) {
        reach[u][v] = 1;
    }
    for (let k = 0; k < numCourses; k++) {
        for (let i = 0; i < numCourses; i++) {
            if (reach[i][k]) {
                for (let j = 0; j < numCourses; j++) {
                    if (reach[k][j]) reach[i][j] = 1;
                }
            }
        }
    }
    return queries.map(([u, v]) => Boolean(reach[u][v]));
};
