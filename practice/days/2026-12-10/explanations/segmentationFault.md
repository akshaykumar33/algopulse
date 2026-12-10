# Segmentation Fault (CodeChef CC-SEGFAULT)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SEGFAULT](https://www.codechef.com/problems/SEGFAULT)
- **Solution File:** `segmentationFault.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
Exactly one person $x$ is the thief (always lies), while all other $N - 1$ people are honest (always tell the truth).
Person $x$ can be the thief if and only if:
1. Person $x$'s claim is false: $x \notin [L_x, R_x]$.
2. Every other person $i \neq x$'s claim is true: $x \in [L_i, R_i]$ for all $i \neq x$.

Using a difference array over $[1..N]$, let $cnt[x]$ be the total number of people $i \in [1..N]$ whose interval $[L_i, R_i]$ covers $x$. Since $x \notin [L_x, R_x]$, condition (2) holds iff $cnt[x] = N - 1$.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(N)$ per test case, $O(\sum N)$ total.
- **Space Complexity:** $O(N)$ for `L`, `R`, and the difference array.

---

## 4. Edge Cases & Boundary Conditions
- Guaranteed at least one valid candidate per test case.
- Multiple candidates must be output in ascending order after printing $K$.
- Minimum $N = 3$ and multi-testcase sum $\sum N \le 10^5$ handled cleanly with per-test `Int32Array`.

---

## 5. Reference Implementation
`solutions/segmentationFault.js`
