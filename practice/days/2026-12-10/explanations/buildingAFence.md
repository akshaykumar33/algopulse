# Building a Fence (Codeforces 1469C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1469C](https://codeforces.com/problemset/problem/1469/C)
- **Difficulty / Rating:** 1600
- **Tags:** dp, greedy, implementation, two pointers
- **Solution File:** `buildingAFence.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
Let $y_i$ be the bottom elevation of fence section $i$ (spanning vertically $[y_i, y_i + k]$).
1. **Overlap Condition:** Adjacent sections $i - 1$ and $i$ share a side of length at least $1$ iff $|y_i - y_{i-1}| \le k - 1$.
2. **Ground & Elevation Rules:** $y_1 = h_1$, $y_n = h_n$, and for $2 \le i \le n - 1$, $y_i \in [h_i, h_i + k - 1]$.
3. **Feasible Interval Propagation:** Because all constraints are intervals and $|y_i - y_{i-1}| \le k - 1$ maps any contiguous interval $[lo, hi]$ to $[lo - (k - 1), hi + (k - 1)]$, the set of reachable valid $y_i$ at every step $i$ is always a single contiguous interval $[lo_i, hi_i]$. Intersecting with $[h_i, h_i + k - 1]$ (or $[h_n, h_n]$ at the last step) gives an exact $O(n)$ decision test.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n)$ per test, $O(\sum n)$ total | Single pass updating $[lo, hi]$ in $O(1)$ per section. |
| **Space Complexity** | $O(1)$ auxiliary | Streams heights directly without storing the array. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 2$:** Immediately checks $|h_2 - h_1| \le k - 1$.
- **Input consumption on early failure:** Even when `nlo > nhi`, the loop continues consuming all $n$ integers of the test case so subsequent test cases stay aligned.
- **Large values ($h_i, k \le 10^8$):** `lo - k + 1` can be negative (down to $-10^8$) and `hi + k - 1` up to $3 \cdot 10^8$, safely within JS `Number`.
