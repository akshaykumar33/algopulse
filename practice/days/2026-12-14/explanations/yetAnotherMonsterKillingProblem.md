# Yet Another Monster Killing Problem (Codeforces 1257D)

- **ID:** 1257D | **Rating:** 1700 | **File:** `solutions/yetAnotherMonsterKillingProblem.js`

## Core Insight
Precompute `best[s]` = maximum power $p$ among heroes with endurance $\ge s$ using a suffix maximum over $s = n \dots 1$. Greedily advance from the first undefeated monster `idx`: extend the streak length `len` while `max(a[idx .. idx+len-1]) <= best[len]`. Each monster is scanned once per day it is defeated plus at most one failed boundary check, yielding linear time.

## Complexity
- **Time:** $O(n + m)$ per test case
- **Space:** $O(n)$
