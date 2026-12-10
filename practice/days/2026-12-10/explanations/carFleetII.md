# Car Fleet II (LeetCode LC-1776)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1776](https://leetcode.com/problems/car-fleet-ii/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `carFleetII.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Process cars from right to left (`n - 1` down to `0`) with a monotonic stack of candidate cars ahead.
2. If car $i$ is no faster than stack top $j$ ($s_i \le s_j$), car $i$ can never catch $j$ and any trailing car faster than $i$ hits $i$ first, so $j$ can be popped permanently.
3. If car $i$ would reach $j$ at or after $j$ already collided into a slower fleet (`ans[j] !== -1 && t >= ans[j]`), pop $j$ and test the next candidate behind the collision.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(N)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Last car never collides (`ans[n - 1] = -1`).
- Strictly increasing speeds from left to right (no collisions at all).
- Simultaneous multi-car collision ($t = \text{ans}[j]$) where popping $j$ preserves the exact collision time with $k$.

---

## 5. Implementation Reference
- Solution: [`carFleetII.js`](../solutions/carFleetII.js)
- Tests: [`carFleetII.json`](../tests/carFleetII.json)
