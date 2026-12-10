# Permutation Shuffle (CodeChef CC-PERMSUFF)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-PERMSUFF](https://www.codechef.com/problems/PERMSUFF)
- **Solution File:** `permutationShuffle.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
Shuffling $[L_i, R_i]$ arbitrarily many times allows any permutation within the union of overlapping intervals.
1. **Connected Components:** Two intervals $[L_1, R_1]$ and $[L_2, R_2]$ merge iff they share at least one index ($\max(L_1, L_2) \le \min(R_1, R_2)$). Note that adjacent non-overlapping intervals like $[1, 2]$ and $[3, 4]$ do not merge.
2. **Linear Sweep:** Record `maxR[L] = max(maxR[L], R)` for all intervals. Sweeping $i = 1..N$ while expanding `curR = max(curR, maxR[i])` identifies each maximal connected interval $[compStart, curR]$ whenever $i = curR$.
3. **Permutation Check:** Since $P$ is a permutation of $1..N$, the elements in $[compStart, curR]$ can be sorted back to $[compStart, curR]$ iff $\min_{x \in [compStart, curR]} P[x] = compStart$ and $\max_{x \in [compStart, curR]} P[x] = curR$.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(N + M)$ per test case (no interval sorting required).
- **Space Complexity:** $O(N)$ for `P` and `maxR`.

---

## 4. Edge Cases & Boundary Conditions
- $L_i = R_i$: length-1 shuffle cannot move elements, handled naturally (`curR` stays at $i$).
- Disjoint intervals $[1, 2]$ and $[3, 4]$: component closes at $i = 2$ before index $3$ opens.
- $M = 0$: every index forms a singleton component requiring $P[i] = i$.

---

## 5. Reference Implementation
`solutions/permutationShuffle.js`
