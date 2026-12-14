# Masha and geometric depression (Codeforces 789B)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [789B](https://codeforces.com/problemset/problem/789/B)
- **Difficulty / Rating:** 1700
- **Tags:** brute force, implementation, math
- **Solution File:** `mashaAndGeometricDepression.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- If $|b_1| > l$, $0$ terms lie within $[-l, l]$. Store the bad integers in a `Set`.
- Handle the repeating degenerate cases explicitly: $b_1 = 0$ (`0` if $0$ is bad else `inf`), $q = 0$ (`inf` unless $0$ is bad, in which case $0$ or $1$ depending on $b_1$), $q = 1$ (`0` if $b_1$ bad else `inf`), and $q = -1$ (`0` if both $b_1$ and $-b_1$ bad else `inf`).
- Otherwise $|q| \ge 2$, so $|b_i|$ grows exponentially and terminates within $O(\log l)$ steps using `BigInt` multiplication.

## 3. Complexity
- **Time Complexity:** $O(m + \log l)$
- **Space Complexity:** $O(m)$
