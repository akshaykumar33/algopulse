# Omkar and Bed Wars (Codeforces 1392D)

- **ID:** 1392D | **Rating:** 1700 | **File:** `solutions/omkarAndBedWars.js`

## Core Insight
A player acts illogically if and only if they are attacked by exactly one neighbor and attack the opposite neighbor, which occurs precisely in the center of `RRR` or `LLL`. Thus a circular configuration is valid iff every maximal run has length $\le 2$. If all characters match, the answer is $\lceil n/3 \rceil$; otherwise rotate to a run boundary and sum $\lfloor L/3 \rfloor$ across runs.

## Complexity
- **Time:** $O(n)$ per test case
- **Space:** $O(n)$
