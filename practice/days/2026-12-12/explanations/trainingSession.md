# [1598D — Training Session](https://codeforces.com/problemset/problem/1598/D)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** combinatorics, data structures, geometry, implementation, math

## 1. Intuition & Core Invariant
Count bad triples (triples that violate both conditions: neither all topics distinct nor all difficulties distinct) and subtract from $\binom{n}{3}$.
Because all $(a_i, b_i)$ pairs are distinct, three problems cannot share all topics without having distinct difficulties, nor share all difficulties without having distinct topics. Thus every bad triple has a unique pivot problem $i = (a_i, b_i)$ paired with one other problem sharing topic $a_i$ and one other problem sharing difficulty $b_i$.
Hence the number of bad triples is $\sum_{i=1}^n (\text{cntA}[a_i] - 1)(\text{cntB}[b_i] - 1)$.

## 2. Algorithm Walkthrough
1. Read $(a_i, b_i)$ and tally `cntA[a_i]` and `cntB[b_i]` in reusable `Int32Array` buffers.
2. Sum `(cntA[a_i] - 1) * (cntB[b_i] - 1)` over all $n$ problems, then clear only the touched frequency entries.
3. Compute $\binom{n}{3}$ safely within 53-bit integers ($\le 1.33 \cdot 10^{15}$) and subtract the bad triples count.

## 3. Complexity
- **Time Complexity:** $O(n)$ per test case, $O(\sum n)$ total.
- **Space Complexity:** $O(n)$ active ($2 \cdot 10^5$ static buffers).

## 4. Reference Solution
See [trainingSession.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/trainingSession.js).
