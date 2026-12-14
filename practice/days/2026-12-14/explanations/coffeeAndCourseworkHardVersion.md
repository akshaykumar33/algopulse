# Coffee and Coursework (Hard Version) (Codeforces 1118D2)

- **ID:** 1118D2 | **Rating:** 1700 | **File:** `solutions/coffeeAndCourseworkHardVersion.js`

## Core Insight
If $\sum a_i < m$, writing $m$ pages is impossible (`-1`). Otherwise, feasibility is monotonic in the number of days $d \in [1, n]$. For fixed $d$, sorting $a$ descending and assigning cup $i$ ($0$-indexed) round-robin to day $i \bmod d$ yields penalty $\lfloor i / d \rfloor$, pairing the largest dosages with the smallest penalties. Binary search finds the minimum feasible $d$.

## Complexity
- **Time:** $O(n \log n)$
- **Space:** $O(n)$
